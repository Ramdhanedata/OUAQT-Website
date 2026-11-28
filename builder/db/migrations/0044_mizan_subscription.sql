-- Mizan's subscription, like Diwan's (decided 2026-11-28, Elboumby).
--
-- A company creates its Mizan account on the Mizan page (phone, password,
-- company name), downloads, and the software opens by itself and starts its
-- free trial, as a Diwan shop does. A Mizan company is a business whose pack
-- is 'mizan': the same serial, trial, licence, devices, payment page and
-- confirmation as every shop, with Mizan's own prices.
--
-- When the trial ends the software asks for a subscription. It is paid in
-- the same lengths as Diwan, one, two, three, six or twelve months. The first
-- payment also activates Mizan: the activation price (price_mizan_activation_mru,
-- 2 400 MRU) includes the first month, so a first payment costs the length
-- plus the activation less one month (builder/payment/pricing.ts).
--
-- The longer lengths start at the monthly price times their months, with no
-- discount, so nothing is offered at a price nobody chose; change them in
-- Réglages, Prices. An empty one is not offered.

insert into settings (key, value, description) values
  ('price_mizan_bimonthly_mru',  '300000',  'Mizan, two months. 2 x the month until set otherwise'),
  ('price_mizan_quarterly_mru',  '450000',  'Mizan, three months. 3 x the month until set otherwise'),
  ('price_mizan_semiannual_mru', '900000',  'Mizan, six months. 6 x the month until set otherwise'),
  ('price_mizan_annual_mru',     '1800000', 'Mizan, a year. 12 x the month until set otherwise')
on conflict (key) do nothing;

update settings
   set description = 'Mizan, paid once to activate it after the trial. Includes the first month. 2 400 MRU since 2026-11-28'
 where key = 'price_mizan_activation_mru';

-- Visitors and the payment page read these before signing in.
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
      'price_mizan_annual_mru'
    )
  );
