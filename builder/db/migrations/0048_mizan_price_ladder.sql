-- Mizan's subscription lengths, repriced on 2026-12-01 (Elboumby).
--
-- Before this, every length cost 1 500 MRU a month. Now a longer length costs
-- less a month:
--
--              price     a month
--   1 month     1 500     1 500
--   2 months    2 800     1 400
--   3 months    4 000     1 333
--   6 months    7 800     1 300
--   1 year     14 500     1 208   (kept at 14 500, 2026-12-02)
--
-- One price per length, no launch price. In the smallest unit, 1 MRU is 100.
-- Changed from the admin area afterwards like any price (Réglages, Mizan).

update settings set value = '150000'::jsonb,  description = 'Mizan, a month. 1 500 MRU',                 updated_at = now() where key = 'price_mizan_monthly_mru';
update settings set value = '280000'::jsonb,  description = 'Mizan, two months. 2 800 MRU since 2026-12-01', updated_at = now() where key = 'price_mizan_bimonthly_mru';
update settings set value = '400000'::jsonb,  description = 'Mizan, three months. 4 000 MRU since 2026-12-01', updated_at = now() where key = 'price_mizan_quarterly_mru';
update settings set value = '780000'::jsonb,  description = 'Mizan, six months. 7 800 MRU since 2026-12-01', updated_at = now() where key = 'price_mizan_semiannual_mru';
update settings set value = '1450000'::jsonb, description = 'Mizan, a year. 14 500 MRU since 2026-12-01',  updated_at = now() where key = 'price_mizan_annual_mru';
