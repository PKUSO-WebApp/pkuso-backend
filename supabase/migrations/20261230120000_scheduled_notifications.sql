-- ============================================
-- 定时祝福通知：到点向成员发系统通知（节日/日期祝福 + 生日祝福）
-- ============================================
--
-- 用途：在特定时间点自动向小程序用户投递「系统通知」（如元旦快乐、生日快乐）。
-- 投递直接写 notifications（category='system'，kind='scheduled_greeting'）——
-- 复用现有「我的 → 通知」列表与未读红点，小程序端无需改动；
-- 同时写一条 system_notifications 历史（publisher_id = NULL，表示系统自动发送）。
--
-- 两张表：
--   · scheduled_notifications —— 规则配置（admin 在 web 端增删改）
--       kind='date'     ：某个具体时刻发一次；repeat_yearly=true 时按其在北京时间下的
--                         月-日 + 时:分 每年重复。
--       kind='birthday' ：每天在 send_time（北京时间）之后检查，给当天过生日的
--                         approved 成员各发一条；标题/内容里的 {name} 替换为成员姓名。
--                         只允许一条生日规则（部分唯一索引）。
--   · scheduled_notification_deliveries —— 投递去重 + 留痕，
--       主键 (schedule_id, user_id, occurrence_date)。occurrence_date 是北京时间日期：
--       同一条规则对同一个人在同一天最多只落一条通知（cron 每 5 分钟跑一次也不会重复）。
--
-- 调度：pg_cron 任务 dispatch-scheduled-notifications，每 5 分钟执行一次
--       public.dispatch_scheduled_notifications()（与 dev/prod 已有的 cleanup-client-error-logs
--       同一套机制；两个环境都装了 pg_cron）。函数内用 advisory lock 串行化，
--       避免手动调用与 pg_cron 并发时重复投递。
--       各条目只在「到点之后」的第一次执行时投递；一次性条目投完写 sent_at 并从此跳过。
--
-- 回滚：
--   SELECT cron.unschedule('dispatch-scheduled-notifications');
--   DROP FUNCTION public.dispatch_scheduled_notifications();
--   DROP TABLE public.scheduled_notification_deliveries;
--   DROP TABLE public.scheduled_notifications;
--   （已投递的 notifications / system_notifications 行不会回滚；需要时手工删除
--     WHERE kind='scheduled_greeting'。）

BEGIN;

CREATE TABLE public.scheduled_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  -- kind='date' 才有意义：发送时刻（带时区）。repeat_yearly=true 时只取其在北京时间下的月-日-时:分。
  send_at timestamptz,
  -- kind='birthday' 才有意义：每天的触发时刻（北京时间挂钟时间）。
  send_time time without time zone NOT NULL DEFAULT '00:00',
  repeat_yearly boolean NOT NULL DEFAULT false,
  enabled boolean NOT NULL DEFAULT true,
  -- kind='date' 的一次性条目发出后写入；其他情况恒为 NULL。
  sent_at timestamptz,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT scheduled_notifications_kind_check
    CHECK (kind IN ('date', 'birthday')),
  CONSTRAINT scheduled_notifications_kind_fields_check
    CHECK (
      (kind = 'date' AND send_at IS NOT NULL)
      OR (kind = 'birthday' AND send_at IS NULL AND repeat_yearly = false)
    ),
  CONSTRAINT scheduled_notifications_title_len_check
    CHECK (char_length(btrim(title)) BETWEEN 1 AND 100),
  CONSTRAINT scheduled_notifications_content_len_check
    CHECK (char_length(btrim(content)) BETWEEN 1 AND 2000)
);

COMMENT ON TABLE public.scheduled_notifications IS
  '定时祝福通知的规则配置（admin 在 web 端管理；由 dispatch_scheduled_notifications 按时间投递）';
COMMENT ON COLUMN public.scheduled_notifications.kind IS
  'date=指定日期/每年重复的祝福；birthday=成员生日当天祝福';
COMMENT ON COLUMN public.scheduled_notifications.send_at IS
  'date 类的发送时刻；repeat_yearly=true 时只取其在 Asia/Shanghai 下的月-日-时:分 每年重复';
COMMENT ON COLUMN public.scheduled_notifications.send_time IS
  'birthday 类每天检查的触发时刻（Asia/Shanghai 挂钟时间，默认 00:00）';
COMMENT ON COLUMN public.scheduled_notifications.sent_at IS
  'date 类一次性条目发出后的时间（之后不再发送）';

-- 生日祝福只保留一条规则：避免管理员不小心建出多条同名祝福导致同一天收多条
CREATE UNIQUE INDEX scheduled_notifications_single_birthday
  ON public.scheduled_notifications (kind)
  WHERE kind = 'birthday';

CREATE TABLE public.scheduled_notification_deliveries (
  schedule_id uuid NOT NULL REFERENCES public.scheduled_notifications(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  occurrence_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (schedule_id, user_id, occurrence_date)
);

COMMENT ON TABLE public.scheduled_notification_deliveries IS
  '定时祝福的投递去重/留痕：(schedule_id, user_id, occurrence_date) 唯一，同一规则对同一人同一天只发一条';
COMMENT ON COLUMN public.scheduled_notification_deliveries.occurrence_date IS
  '归属日期（Asia/Shanghai）：date 类为规则的发送日期，birthday 类为生日当天日期';

ALTER TABLE public.scheduled_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "scheduled_notifications: 管理员可查看"
  ON public.scheduled_notifications
  FOR SELECT
  TO authenticated
  USING ((SELECT public.is_admin()));
GRANT SELECT ON public.scheduled_notifications TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scheduled_notifications TO service_role;

-- 投递记录只给 service_role 用（web 端不直接读）；anon/authenticated 无策略且无表权限
ALTER TABLE public.scheduled_notification_deliveries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.scheduled_notification_deliveries FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scheduled_notification_deliveries TO service_role;

CREATE OR REPLACE FUNCTION public.dispatch_scheduled_notifications()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_now        timestamptz := now();
  v_today      date := (now() AT TIME ZONE 'Asia/Shanghai')::date;
  v_local_time time := (now() AT TIME ZONE 'Asia/Shanghai')::time;
  v_schedule   public.scheduled_notifications%ROWTYPE;
  v_local_at   timestamp;
  v_occurrence date;
  v_count      integer;
  v_sent_total integer := 0;
BEGIN
  -- 串行化：pg_cron 与手动调用（或两次调度重叠）不会并发重复投递
  PERFORM pg_advisory_xact_lock(
    pg_catalog.hashtextextended('public.dispatch_scheduled_notifications', 0)
  );

  FOR v_schedule IN
    SELECT *
    FROM public.scheduled_notifications
    WHERE enabled
    ORDER BY created_at, id
  LOOP
    v_count := 0;

    IF v_schedule.kind = 'date' THEN
      v_local_at := v_schedule.send_at AT TIME ZONE 'Asia/Shanghai';
      v_occurrence := v_local_at::date;

      IF v_schedule.repeat_yearly THEN
        -- 每年重复：北京时间月-日对上「今天」，且挂钟时刻已到
        IF v_occurrence <> v_today OR v_local_at::time > v_local_time THEN
          CONTINUE;
        END IF;
      ELSE
        -- 一次性：到点且尚未投递过
        IF v_schedule.sent_at IS NOT NULL OR v_schedule.send_at > v_now THEN
          CONTINUE;
        END IF;
      END IF;

      WITH inserted AS (
        INSERT INTO public.scheduled_notification_deliveries (schedule_id, user_id, occurrence_date, created_at)
        SELECT v_schedule.id, p.id, v_occurrence, v_now
        FROM public.profiles p
        WHERE p.status = 'approved'::public."profileStatus"
        ON CONFLICT DO NOTHING
        RETURNING user_id
      ),
      delivered AS (
        INSERT INTO public.notifications (user_id, category, title, content, kind, meta, created_at)
        SELECT i.user_id,
               'system'::public."notificationCategory",
               v_schedule.title,
               v_schedule.content,
               'scheduled_greeting',
               jsonb_build_object('schedule_id', v_schedule.id, 'occurrence_date', v_occurrence),
               v_now
        FROM inserted i
        RETURNING 1
      )
      SELECT count(*) INTO v_count FROM delivered;

      v_sent_total := v_sent_total + v_count;

      IF v_count > 0 THEN
        INSERT INTO public.system_notifications (title, content, publisher_id, created_at)
        VALUES (v_schedule.title, v_schedule.content, NULL, v_now);
      END IF;

      IF NOT v_schedule.repeat_yearly THEN
        UPDATE public.scheduled_notifications
           SET sent_at = v_now, updated_at = v_now
         WHERE id = v_schedule.id AND sent_at IS NULL;
      END IF;

    ELSIF v_schedule.kind = 'birthday' THEN
      IF v_local_time < v_schedule.send_time THEN
        CONTINUE;
      END IF;

      WITH inserted AS (
        INSERT INTO public.scheduled_notification_deliveries (schedule_id, user_id, occurrence_date, created_at)
        SELECT v_schedule.id, p.id, v_today, v_now
        FROM public.profiles p
        WHERE p.status = 'approved'::public."profileStatus"
          AND p.birthday IS NOT NULL
          AND EXTRACT(MONTH FROM p.birthday) = EXTRACT(MONTH FROM v_today)
          AND EXTRACT(DAY FROM p.birthday) = EXTRACT(DAY FROM v_today)
        ON CONFLICT DO NOTHING
        RETURNING user_id
      ),
      delivered AS (
        INSERT INTO public.notifications (user_id, category, title, content, kind, meta, created_at)
        SELECT i.user_id,
               'system'::public."notificationCategory",
               replace(v_schedule.title, '{name}', coalesce(nullif(btrim(p.full_name), ''), '同学')),
               replace(v_schedule.content, '{name}', coalesce(nullif(btrim(p.full_name), ''), '同学')),
               'scheduled_greeting',
               jsonb_build_object('schedule_id', v_schedule.id, 'occurrence_date', v_today),
               v_now
        FROM inserted i
        JOIN public.profiles p ON p.id = i.user_id
        RETURNING 1
      )
      SELECT count(*) INTO v_count FROM delivered;

      v_sent_total := v_sent_total + v_count;

      IF v_count > 0 THEN
        -- 历史里存模板原文（{name} 不替换，代表一条规则而不是某个人的那一份）
        INSERT INTO public.system_notifications (title, content, publisher_id, created_at)
        VALUES (v_schedule.title, v_schedule.content, NULL, v_now);
      END IF;
    END IF;
  END LOOP;

  RETURN jsonb_build_object('sent', v_sent_total);
END
$function$;

-- 只给 pg_cron（以 postgres 身份）调用；客户端角色一律不给 EXECUTE
REVOKE ALL ON FUNCTION public.dispatch_scheduled_notifications() FROM PUBLIC, anon, authenticated;

-- 调度：与 20260927120000（cleanup-client-error-logs）同样的「尽力而为」写法。
DO $do$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    RAISE EXCEPTION 'pg_cron 未安装';
  END IF;
  PERFORM cron.schedule(
    'dispatch-scheduled-notifications',
    '*/5 * * * *',
    $job$SELECT public.dispatch_scheduled_notifications()$job$
  );
  RAISE NOTICE '定时祝福调度已排程（每 5 分钟）';
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING '定时祝福未自动排程（pg_cron 不可用？）：%', SQLERRM;
END
$do$;

COMMIT;
