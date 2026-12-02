-- Diwan's free trial: 3 days instead of 30, decided 2026-12-02 (Elboumby).
-- The same length as Mizan's (mizan_trial_days, 0046).
--
-- Every page that names the trial reads trial_days (the Diwan page, the
-- trade pages, pricing, the download steps, the terms), and so does the
-- licence server when it starts a trial (api/licence/activate). Nothing else
-- to change.
--
-- A trial already started keeps the end date it was given: that date is in
-- the shop's licence file, and this only applies to trials that start from
-- now on.
--
-- The trial summary (0010), what the owner's shop did during the trial, was
-- shown 5 days before the end. With 3 days it would open on the first day,
-- before there is anything to show, so it moves to the last day. It is
-- shared with Mizan, whose trial was already 3 days.
--
-- Both can be changed again from the admin area (Réglages, Essai).

update settings
   set value = '3'::jsonb,
       description = 'Diwan: days of free trial, from the first activation. 3 since 2026-12-02 (was 30)',
       updated_at = now()
 where key = 'trial_days';

update settings
   set value = '1'::jsonb,
       description = 'Days before a trial ends when the app shows the owner his own figures. 1 since 2026-12-02, with 3-day trials',
       updated_at = now()
 where key = 'trial_summary_days';
