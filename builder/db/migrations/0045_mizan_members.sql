-- Mizan's accounts (decided 2026-11-28, Elboumby): every person who works in
-- a company's books has an account of his own, with a role, and can work on
-- his own computer, on a computer the company shares, or both.
--
-- The owner is the first member, an administrateur, made with the company.
-- He invites the others by phone number from Mizan (Réglages, Utilisateurs)
-- and gives each a role. The invited person signs in to Mizan with that
-- number and sets his password the first time; from then on it is his
-- account, the same as the owner's, under the Mizan login namespace
-- (<digits>.mizan@<account domain>).
--
-- The roles are Mizan's own and Mizan enforces them:
--   admin       everything, the users included
--   comptable   everything but the users
--   commercial  sales, clients, articles, payments in, the dashboard
--   caissier    sales invoices, clients and payments in
--
-- The books never come here. What a member's computers share passes through
-- /api/sync sealed with the company's serial, as Diwan's devices do.

create table if not exists mizan_members (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses (id) on delete cascade,
  -- Null until the invited person signs in for the first time.
  user_id     uuid references auth.users (id) on delete set null,
  -- Digits only, as typed by whoever invited him, without the country code.
  phone       text not null,
  name        text not null,
  role        text not null check (role in ('admin', 'comptable', 'commercial', 'caissier')),
  status      text not null default 'active' check (status in ('active', 'removed')),
  invited_by  uuid references mizan_members (id) on delete set null,
  created_at  timestamptz not null default now(),
  unique (business_id, phone)
);
create index if not exists mizan_members_user on mizan_members (user_id);
alter table mizan_members enable row level security;
-- No policy: only the server reads and writes members, for the app's calls.

-- A member signed in on a computer. The app keeps the token and sends it with
-- what only that member may do (inviting, changing a role). Only its hash is
-- kept here.
create table if not exists mizan_sessions (
  token_hash  text primary key,
  member_id   uuid not null references mizan_members (id) on delete cascade,
  device_id   text not null,
  created_at  timestamptz not null default now(),
  last_used   timestamptz not null default now()
);
create index if not exists mizan_sessions_member on mizan_sessions (member_id);
alter table mizan_sessions enable row level security;

-- Every company that already has Mizan: its owner becomes its first member.
insert into mizan_members (business_id, user_id, phone, name, role)
select b.id, b.owner_id, split_part(u.email, '.mizan@', 1), coalesce(nullif(b.name_latin, ''), 'Administrateur'), 'admin'
  from businesses b
  join auth.users u on u.id = b.owner_id
 where b.pack = 'mizan'
   and u.email like '%.mizan@%'
on conflict (business_id, phone) do nothing;

-- A company's people each have a computer, and some share one: Mizan counts
-- its own devices, apart from Diwan's max_devices.
insert into settings (key, value, description) values
  ('mizan_max_devices', '5', 'Mizan: computers one company may run on, all its members together')
on conflict (key) do nothing;

drop policy if exists settings_public_read on settings;
create policy settings_public_read on settings
  for select
  to anon, authenticated
  using (
    key in (
      'trial_days',
      'renewal_grace_days',
      'max_devices',
      'enabled_packs',
      'support_whatsapp',
      'price_installation_builder_mru',
      'price_annual_launch_mru',
      'price_annual_standard_mru',
      'price_quarterly_standard_mru',
      'price_setup_visit_mru',
      'price_extra_device_launch_mru',
      'price_extra_device_standard_mru',
      'price_installation_launch_mru',
      'price_installation_standard_mru',
      'price_perpetual_launch_mru',
      'price_perpetual_standard_mru',
      'bespoke_maintenance_percent',
      'bespoke_maintenance_from_month',
      'launch_clients_limit',
      'launch_price_freeze_years',
      'referral_free_months',
      'tutorial_video_windows_url',
      'tutorial_video_mac_url',
      'installer_url_windows_pharmacy',
      'installer_url_mac_pharmacy',
      'installer_url_windows_bakery',
      'installer_url_mac_bakery',
      'installer_url_windows_restaurant',
      'installer_url_mac_restaurant',
      'installer_url_windows_warehouse',
      'installer_url_mac_warehouse',
      'installer_url_windows_shop',
      'installer_url_mac_shop',
      'installer_url_windows_hotel',
      'installer_url_mac_hotel',
      'installer_url_windows_transport',
      'installer_url_mac_transport',
      'installer_url_windows_general',
      'installer_url_mac_general',
      'price_semiannual_launch_mru',
      'price_semiannual_standard_mru',
      'installer_url_windows_wash',
      'installer_url_mac_wash',
      'price_quarterly_launch_mru',
      'price_bimonthly_launch_mru',
      'price_bimonthly_standard_mru',
      'price_monthly_launch_mru',
      'price_monthly_standard_mru',
      'price_mizan_monthly_mru',
      'price_mizan_activation_mru',
      'mizan_installer_windows_url',
      'mizan_installer_mac_url',
      'mizan_installer_mac_intel_url',
      'price_mizan_bimonthly_mru',
      'price_mizan_quarterly_mru',
      'price_mizan_semiannual_mru',
      'price_mizan_annual_mru',
      'mizan_max_devices'
    )
  );
