-- One row per page view or contact click on the portfolio. No names, IP addresses or cookies.
create table public.portfolio_visits (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  visit uuid not null,
  event text not null check (event in ('view', 'resume', 'email', 'linkedin')),
  path text check (length(path) <= 200),
  referrer text check (length(referrer) <= 200),
  utm_source text check (length(utm_source) <= 200),
  utm_medium text check (length(utm_medium) <= 200),
  utm_campaign text check (length(utm_campaign) <= 200),
  utm_content text check (length(utm_content) <= 200),
  utm_term text check (length(utm_term) <= 200),
  country text check (length(country) <= 2),
  device text check (device in ('phone', 'computer'))
);
create index portfolio_visits_at on public.portfolio_visits (at);

-- The site may add rows and nothing else: it can't read, change or delete them.
alter table public.portfolio_visits enable row level security;
revoke all on public.portfolio_visits from anon, authenticated;
grant insert (visit, event, path, referrer, utm_source, utm_medium, utm_campaign, utm_content, utm_term, country, device)
  on public.portfolio_visits to anon;
create policy "site adds visits" on public.portfolio_visits for insert to anon with check (true);
