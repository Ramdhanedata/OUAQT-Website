-- Mizan, OUAQT's second product: management and accounting for companies.
--
-- Decided 2026-11-28 (Elboumby): a company downloads Mizan, pays 2 400 MRU
-- to activate it, then 1 500 MRU a month. One price each, no launch price.
-- In the smallest unit, 1 MRU is 100. Both are changed from the admin area
-- afterwards like any price, under Prices.
--
-- Its download addresses start empty: the installers are not published yet,
-- and an empty address makes the Mizan page say the download is coming.
-- They are named mizan_installer_* rather than installer_url_*_mizan on
-- purpose: the admin's Downloads block saves one address for every
-- installer_url_* key at once, and that must never send a company to the
-- Diwan installer. When the release is out (ouaqt-releases):
--
--   update settings set value = '"https://github.com/Ramdhanedata/ouaqt-releases/releases/download/<tag>/Mizan-windows-setup.exe"'
--    where key = 'mizan_installer_windows_url';

insert into settings (key, value, description) values
  ('price_mizan_monthly_mru',     '150000', 'Mizan, per month. 1 500 MRU since 2026-11-28'),
  ('price_mizan_activation_mru',  '240000', 'Mizan, paid once to activate it after download. 2 400 MRU since 2026-11-28'),
  ('mizan_installer_windows_url', '""',     'Download address for Mizan, on Windows. Empty: the page says it is coming'),
  ('mizan_installer_mac_url',     '""',     'Download address for Mizan, on a Mac. Empty: the page says it is coming')
on conflict (key) do nothing;

-- Visitors read Mizan's prices and download addresses before signing in.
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
      'mizan_installer_mac_url'
    )
  );
