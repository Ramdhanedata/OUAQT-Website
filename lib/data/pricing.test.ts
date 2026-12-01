import { describe, expect, it } from "vitest";
import { LICENCE_LENGTHS, LICENCE_PLANS } from "@/builder/payment/pricing";
import { shownPrice } from "./pricing";

/*
 * What the marketing pages show when settings cannot be read: the decided
 * figures, and "coming soon" for a length only settings price.
 */
describe("a price on the marketing pages, with no settings", () => {
  it("shows the decided year and six months", () => {
    expect(shownPrice("annual", null, true).amount).toBe(1500000);
    expect(shownPrice("semiannual", null, false).amount).toBe(900000);
  });

  it("shows the extra device and visit, one price each", () => {
    expect(shownPrice("extra_device", null, true)).toEqual({ plan: "extra_device", amount: 300000, standard: 300000, launch: false });
    expect(shownPrice("setup_visit", null, true).amount).toBe(500000);
  });

  it("shows the month, two and three months at their launch and standard prices (2026-12-01)", () => {
    expect(shownPrice("monthly", null, true)).toEqual({ plan: "monthly", amount: 150000, standard: 180000, launch: true });
    expect(shownPrice("bimonthly", null, true)).toEqual({ plan: "bimonthly", amount: 280000, standard: 350000, launch: true });
    expect(shownPrice("quarterly", null, true)).toEqual({ plan: "quarterly", amount: 400000, standard: 510000, launch: true });
    expect(shownPrice("monthly", null, false).amount).toBe(180000);
  });

  it("never charges more a month for a longer length", () => {
    for (const launch of [true, false]) {
      const perMonth = LICENCE_LENGTHS.map(({ plan, months }) => shownPrice(plan, null, launch).amount! / months);
      // LICENCE_LENGTHS runs longest first, so each month price is at most the next one's.
      for (let i = 0; i < perMonth.length - 1; i++) expect(perMonth[i]).toBeLessThanOrEqual(perMonth[i + 1]);
    }
  });

  it("covers every length a licence is paid for", () => {
    for (const plan of LICENCE_PLANS) expect(shownPrice(plan, null, false).plan).toBe(plan);
  });
});
