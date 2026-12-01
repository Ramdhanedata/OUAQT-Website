-- Diwan's licence lengths, repriced on 2026-12-01 (website audit).
--
-- Before this, a longer length cost more a month than a shorter one: two
-- months came to 1 150 MRU a month and a year to 1 250. Now each length costs
-- the same or less a month than the one before it, at launch and standard
-- prices alike.
--
--              launch    a month   standard   a month
--   1 month     1 500     1 500     1 800      1 800
--   2 months    2 800     1 400     3 500      1 750
--   3 months    4 000     1 333     5 100      1 700
--   6 months    7 500     1 250     9 000      1 500
--   1 year     15 000     1 250    18 000      1 500
--
-- Six months and a year keep their prices. The month goes from 1 300 to
-- 1 500 at launch, so an owner who renews by the month pays 200 MRU more.
-- In the smallest unit, 1 MRU is 100. Changed from the admin area afterwards
-- like any price.

update settings set value = '150000'::jsonb, updated_at = now() where key = 'price_monthly_launch_mru';
update settings set value = '180000'::jsonb, updated_at = now() where key = 'price_monthly_standard_mru';
update settings set value = '280000'::jsonb, updated_at = now() where key = 'price_bimonthly_launch_mru';
update settings set value = '350000'::jsonb, updated_at = now() where key = 'price_bimonthly_standard_mru';
update settings set value = '400000'::jsonb, updated_at = now() where key = 'price_quarterly_launch_mru';
update settings set value = '510000'::jsonb, updated_at = now() where key = 'price_quarterly_standard_mru';
update settings set value = '750000'::jsonb, updated_at = now() where key = 'price_semiannual_launch_mru';
update settings set value = '900000'::jsonb, updated_at = now() where key = 'price_semiannual_standard_mru';
update settings set value = '1500000'::jsonb, updated_at = now() where key = 'price_annual_launch_mru';
update settings set value = '1800000'::jsonb, updated_at = now() where key = 'price_annual_standard_mru';
