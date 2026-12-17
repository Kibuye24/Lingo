-- Web Push subscriptions, per user and per device.
--
-- One row per browser/installed app that has allowed notifications. The
-- endpoint is the push service URL the browser handed out; p256dh/auth are the
-- keys the server encrypts each message with. A user can have several rows
-- (phone, laptop) and gets the reminder on each.
--
-- reminder_hour and timezone are the learner's choice of when to be nudged;
-- last_sent_on stops the sender from reminding twice in one day however often
-- it runs.

create table if not exists public.push_subscriptions (
  endpoint      text        primary key,
  user_id       uuid        not null references auth.users (id) on delete cascade,
  p256dh        text        not null,
  auth          text        not null,
  timezone      text        not null default 'UTC',
  reminder_hour int         not null default 19 check (reminder_hour between 0 and 23),
  last_sent_on  date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);

alter table public.push_subscriptions enable row level security;

drop policy if exists "own rows" on public.push_subscriptions;
create policy "own rows" on public.push_subscriptions
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
