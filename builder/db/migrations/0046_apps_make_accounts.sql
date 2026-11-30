-- Accounts are made in the apps themselves (decided 2026-11-30, Elboumby).
--
-- The website no longer asks for a shop's or a company's details. For Diwan
-- it asks only the trade, then offers that trade's download straight away;
-- for Mizan it offers the download. On first start the app asks the rest
-- (the name, the phone, the password, and for a shop its details and logo)
-- and makes the account itself (/api/builder/register, /api/mizan/register).
--
-- So that Diwan opens on the trade chosen on the website, the download leaves
-- a short note, the trade and the kind of computer against a hash of the
-- connection it came from, as the nearby activation does. The app asks for
-- it on first start; the note is kept a day and holds nothing personal.
create table if not exists download_intents (
  id          uuid primary key default gen_random_uuid(),
  place_hash  text not null,
  pack        text not null,
  platform    text,
  created_at  timestamptz not null default now()
);
create index if not exists download_intents_place on download_intents (place_hash, created_at desc);
alter table download_intents enable row level security;
-- No policy: only the server reads and writes it.

-- Mizan: no activation fee any more, a 3-day free trial, then 1 500 MRU a
-- month or two, three, six or twelve months at once. The activation price is
-- emptied rather than deleted, so its history stays readable.
update settings
   set value = 'null',
       description = 'No longer charged since 2026-11-30: Mizan has a 3-day trial, then the monthly price or a longer length'
 where key = 'price_mizan_activation_mru';

insert into settings (key, value, description) values
  ('mizan_trial_days', '3', 'Mizan: days of free trial, from the first activation (Diwan uses trial_days)')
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
      'mizan_max_devices',
      'mizan_trial_days'
    )
  );
