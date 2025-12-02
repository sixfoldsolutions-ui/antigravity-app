-- Enable extensions
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Function to trigger calls
create or replace function public.trigger_scheduled_calls()
returns void as $$
declare
  goal_record record;
  current_day text;
  current_time time;
begin
  -- Get current day and time (UTC)
  current_day := to_char(now(), 'Dy'); -- 'Mon', 'Tue', etc.
  current_time := now()::time;

  -- Select active goals scheduled for now (approximate match within last 15 mins)
  for goal_record in
    select g.id, g.user_id, p.subscription_tier
    from public.goals g
    join public.profiles p on g.user_id = p.id
    where g.active = true
    and current_day = any(g.schedule_days)
    and g.schedule_time between (current_time - interval '15 minutes') and current_time
  loop
    -- Check subscription limits (Simplified logic here, ideally check usage logs)
    -- For now, just trigger the call
    
    -- Make HTTP request to backend /start-call endpoint
    -- Replace 'YOUR_BACKEND_URL' with the actual deployed URL
    perform net.http_post(
      url := 'https://your-backend-url.com/start-call',
      body := jsonb_build_object('userId', goal_record.user_id, 'goalId', goal_record.id)
    );
  end loop;
end;
$$ language plpgsql;

-- Schedule the cron job to run every 15 minutes
select cron.schedule(
  'trigger-calls-every-15-mins',
  '*/15 * * * *', -- Every 15 minutes
  $$ select public.trigger_scheduled_calls() $$
);
