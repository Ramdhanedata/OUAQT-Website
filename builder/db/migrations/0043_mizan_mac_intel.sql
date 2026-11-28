-- Mizan's Mac download, split by processor, as the Diwan installers are.
--
-- A Mac with an Apple chip (M1, M2, M3, M4...) and an Intel Mac each get their
-- own installer, built on its own kind of machine (the Mizan repository's
-- installers workflow). mizan_installer_mac_url is now the Apple-chip one;
-- this adds the Intel one. The Mizan page offers the right one to the
-- visitor's computer and keeps the others one click away.
--
-- The installers are published by the Mizan workflow to the rolling release
-- "mizan" in Ramdhanedata/ouaqt-releases, whose addresses never change:
--
--   update settings set value = '"https://github.com/Ramdhanedata/ouaqt-releases/releases/download/mizan/Mizan-windows-setup.exe"' where key = 'mizan_installer_windows_url';
--   update settings set value = '"https://github.com/Ramdhanedata/ouaqt-releases/releases/download/mizan/Mizan-mac-arm64.dmg"'   where key = 'mizan_installer_mac_url';
--   update settings set value = '"https://github.com/Ramdhanedata/ouaqt-releases/releases/download/mizan/Mizan-mac-x64.dmg"'     where key = 'mizan_installer_mac_intel_url';
--
-- They start empty here, and are set once the files are there, from the
-- admin area (Réglages, Téléchargements) or with the lines above: an address
-- set before its file exists would be a broken link.

insert into settings (key, value, description) values
  ('mizan_installer_mac_intel_url', '""', 'Download address for Mizan, on an Intel Mac. Empty: that button is not shown')
on conflict (key) do nothing;

update settings
   set description = 'Download address for Mizan, on a Mac with an Apple chip. Empty: the page says it is coming'
 where key = 'mizan_installer_mac_url';

-- Visitors read the new address before signing in, like the other two.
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
      'mizan_installer_mac_intel_url'
    )
  );
