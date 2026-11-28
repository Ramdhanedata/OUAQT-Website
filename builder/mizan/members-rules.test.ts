import { describe, expect, it } from "vitest";
import { decideChange, loginForMizan, mizanPhone, shown, type Member } from "./members-rules";

const B = "11111111-1111-4111-8111-111111111111";
const member = (id: string, role: Member["role"], status: Member["status"] = "active", phone = `3800000${id}`): Member => ({
  id,
  business_id: B,
  user_id: `user-${id}`,
  phone,
  name: `Person ${id}`,
  role,
  status,
});

describe("a Mizan company's people", () => {
  const owner = member("1", "admin");
  const accountant = member("2", "comptable");
  const team = [owner, accountant];

  it("lets an administrateur invite someone by phone with a role", () => {
    const decided = decideChange(owner, team, "invite", { name: "Aminetou", phone: "+222 44 55 66 77", role: "caissier" });
    expect(decided).toEqual({ ok: true, value: { business_id: B, phone: "22244556677", name: "Aminetou", role: "caissier", status: "active", user_id: null } });
  });

  it("refuses everyone else", () => {
    expect(decideChange(accountant, team, "invite", { name: "X", phone: "44556677", role: "admin" })).toMatchObject({ ok: false, error: "not_admin" });
  });

  it("does not invite the same number twice, but brings back someone removed", () => {
    expect(decideChange(owner, team, "invite", { name: "Again", phone: accountant.phone, role: "commercial" })).toMatchObject({ ok: false, error: "already_member" });
    const gone = member("3", "commercial", "removed");
    expect(decideChange(owner, [...team, gone], "invite", { name: "Back", phone: gone.phone, role: "caissier" })).toEqual({
      ok: true,
      value: { id: "3", business_id: B, name: "Back", role: "caissier", status: "active" },
    });
  });

  it("never leaves the company without an administrateur", () => {
    expect(decideChange(owner, team, "remove", { id: "1" })).toMatchObject({ ok: false, error: "last_admin" });
    expect(decideChange(owner, team, "update", { id: "1", role: "comptable" })).toMatchObject({ ok: false, error: "last_admin" });
    const second = member("4", "admin");
    expect(decideChange(owner, [...team, second], "update", { id: "1", role: "comptable" })).toMatchObject({ ok: true });
  });

  it("changes a role and removes someone", () => {
    expect(decideChange(owner, team, "update", { id: "2", role: "commercial" })).toMatchObject({ ok: true, value: { id: "2", role: "commercial" } });
    expect(decideChange(owner, team, "remove", { id: "2" })).toMatchObject({ ok: true, value: { id: "2", status: "removed" } });
  });

  it("makes the same login as the Mizan page, and never shows the account's id", () => {
    expect(mizanPhone("+222 38-08 72 72")).toBe("22238087272");
    expect(loginForMizan("38 08 72 72")).toMatch(/^38087272\.mizan@/);
    expect(shown(owner)).toEqual({ id: "1", name: "Person 1", phone: owner.phone, role: "admin", active: true, joined: true });
  });
});
