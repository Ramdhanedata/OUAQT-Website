import { beforeEach, describe, expect, it, vi } from "vitest";

/*
 * Mizan's people through the real routes (/api/mizan/sign-in and
 * /api/mizan/members) and the real rules, over a small database held in
 * memory. Supabase's own password check is played by a list of accounts.
 */

type Row = Record<string, unknown>;
let tables: Record<string, Row[]> = {};
let accounts: { id: string; email: string; password: string }[] = [];

function from(table: string) {
  const filters: ((row: Row) => boolean)[] = [];
  let mode: "select" | "insert" | "update" | "delete" = "select";
  let patch: Row = {};
  let columns = "*";
  let limit: number | null = null;

  const embed = (row: Row): Row => {
    if (!columns.includes("businesses!inner(")) return { ...row };
    const company = (tables.businesses ?? []).find((one) => one.id === row.business_id);
    return { ...row, businesses: company ? { name_latin: company.name_latin, pack: company.pack } : null };
  };

  const run = async () => {
    const rows = (tables[table] ?? []).filter((row) => filters.every((keep) => keep(row)));
    if (mode === "insert") return { data: null, error: null };
    if (mode === "update") {
      rows.forEach((row) => Object.assign(row, patch));
      return { data: null, error: null };
    }
    if (mode === "delete") {
      tables[table] = (tables[table] ?? []).filter((row) => !rows.includes(row));
      return { data: null, error: null };
    }
    const out = rows.map(embed).filter((row) => !columns.includes("!inner") || row.businesses);
    return { data: limit === null ? out : out.slice(0, limit), error: null };
  };

  const builder = {
    select(chosen = "*") {
      columns = chosen;
      return builder;
    },
    eq(key: string, value: unknown) {
      filters.push((row) => row[key] === value);
      return builder;
    },
    is(key: string, value: unknown) {
      filters.push((row) => (row[key] ?? null) === value);
      return builder;
    },
    in(key: string, values: unknown[]) {
      filters.push((row) => values.includes(row[key]));
      return builder;
    },
    /* The wrong-password count (configuration_code_attempts), one row per key. */
    upsert(value: Row) {
      mode = "insert";
      const rows = (tables[table] ??= []);
      const kept = rows.find((row) => row.key === value.key);
      if (kept) Object.assign(kept, value);
      else rows.push({ ...value });
      return builder;
    },
    order() {
      return builder;
    },
    limit(count: number) {
      limit = count;
      return builder;
    },
    insert(value: Row | Row[]) {
      mode = "insert";
      for (const one of Array.isArray(value) ? value : [value]) (tables[table] ??= []).push({ id: crypto.randomUUID(), user_id: null, ...one });
      return builder;
    },
    update(value: Row) {
      mode = "update";
      patch = value;
      return builder;
    },
    delete() {
      mode = "delete";
      return builder;
    },
    async maybeSingle() {
      const { data } = await run();
      return { data: (data as Row[] | null)?.[0] ?? null, error: null };
    },
    then(resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) {
      return run().then(resolve, reject);
    },
  };
  return builder;
}

const fakeDb = {
  from,
  auth: {
    admin: {
      createUser: async ({ email, password }: { email: string; password: string }) => {
        if (accounts.some((one) => one.email === email)) return { data: null, error: { message: "A user with this email address has already been registered", status: 422 } };
        const id = crypto.randomUUID();
        accounts.push({ id, email, password });
        return { data: { user: { id } }, error: null };
      },
      updateUserById: async (id: string, { password }: { password: string }) => {
        const found = accounts.find((one) => one.id === id);
        if (found) found.password = password;
        return { data: {}, error: found ? null : { message: "not found" } };
      },
    },
  },
};

vi.mock("server-only", () => ({}));
vi.mock("@/builder/db/server", () => ({ adminClient: () => fakeDb }));
vi.mock("@/builder/db/audit", () => ({ audit: async () => undefined }));
vi.mock("@/builder/db/env", () => ({ supabaseUrl: "http://db", supabaseAnonKey: "anon" }));
vi.mock("@/builder/serial/cipher", () => ({ decryptSerial: async (stored: string) => stored.replace("cipher:", "") }));
vi.mock("@/lib/rate-limit", () => ({ limitPerCaller: () => () => false }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
        const found = accounts.find((one) => one.email === email && one.password === password);
        return found ? { data: { user: { id: found.id } }, error: null } : { data: { user: null }, error: { message: "Invalid login credentials" } };
      },
    },
  }),
}));

const { POST: signInRoute } = await import("@/app/api/mizan/sign-in/route");
const { POST: membersRoute } = await import("@/app/api/mizan/members/route");
const { hashToken } = await import("@/builder/licence/devices");
const { loginForMizan } = await import("./members-rules");

const COMPANY = "11111111-1111-4111-8111-111111111111";
const OWNER = "22222222-2222-4222-8222-222222222222";
const DEVICE_TOKEN = "device-token-of-the-owners-pc";

async function call(route: (request: Request) => Promise<Response>, body: Row) {
  const response = await route(new Request("http://localhost/api", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }));
  return { status: response.status, body: (await response.json()) as Row };
}

beforeEach(async () => {
  accounts = [{ id: OWNER, email: loginForMizan("38087272"), password: "owner-password" }];
  tables = {
    businesses: [{ id: COMPANY, name_latin: "Sahel Distribution", pack: "mizan" }],
    serials: [{ business_id: COMPANY, serial_cipher: "cipher:MZ7K2Q9X" }],
    mizan_members: [{ id: "33333333-3333-4333-8333-333333333333", business_id: COMPANY, user_id: OWNER, phone: "38087272", name: "Elboumby", role: "admin", status: "active" }],
    mizan_sessions: [],
    devices: [
      { business_id: COMPANY, device_id: "mizan-owner-pc", status: "active", token_hash: await hashToken(DEVICE_TOKEN) },
      { business_id: COMPANY, device_id: "mizan-shop-pc", status: "active", token_hash: await hashToken("shop-pc-token-0000000") },
    ],
  };
});

describe("signing in to Mizan", () => {
  it("lists the owner's company with its serial, for a computer not yet activated", async () => {
    const answer = await call(signInRoute, { phone: "38 08 72 72", password: "owner-password", deviceId: "mizan-new-pc" });
    expect(answer.status).toBe(200);
    expect(answer.body.companies).toEqual([{ businessId: COMPANY, name: "Sahel Distribution", role: "admin", serial: "MZ7K2Q9X" }]);
    expect(answer.body.memberToken).toBeUndefined();
  });

  it("refuses a wrong password", async () => {
    expect((await call(signInRoute, { phone: "38087272", password: "nope", deviceId: "mizan-new-pc" })).body).toEqual({ error: "wrong_password" });
  });

  it("makes whoever keeps guessing one number's password wait, even with the right one, and only for that number", async () => {
    tables.configuration_code_attempts = [];
    for (let guess = 0; guess < 5; guess += 1) {
      expect((await call(signInRoute, { phone: "38087272", password: `guess-${guess}`, deviceId: "mizan-new-pc" })).body).toEqual({ error: "wrong_password" });
    }
    const locked = await call(signInRoute, { phone: "+222 38 08 72 72", password: "owner-password", deviceId: "mizan-new-pc" });
    expect(locked.status).toBe(429);
    expect(locked.body).toMatchObject({ error: "slow_down", retryAfter: expect.any(Number) });

    /* Another number is not held up by the guesses at this one. */
    accounts.push({ id: "other", email: loginForMizan("22334455"), password: "other-password" });
    expect((await call(signInRoute, { phone: "22334455", password: "wrong", deviceId: "mizan-new-pc" })).body).toEqual({ error: "wrong_password" });

    /* Once the wait is over, the right password opens and the count for the number goes. */
    for (const row of tables.configuration_code_attempts) row.locked_until = null;
    expect((await call(signInRoute, { phone: "38087272", password: "owner-password", deviceId: "mizan-new-pc" })).status).toBe(200);
    expect(tables.configuration_code_attempts.filter((row) => (row.failures as number) >= 5)).toHaveLength(0);
  });

  it("gives an activated computer who he is and a token, and only that computer", async () => {
    const answer = await call(signInRoute, { phone: "38087272", password: "owner-password", deviceId: "mizan-owner-pc", businessId: COMPANY, deviceToken: DEVICE_TOKEN });
    expect(answer.status).toBe(200);
    expect(answer.body.member).toMatchObject({ name: "Elboumby", role: "admin" });
    expect(typeof answer.body.memberToken).toBe("string");
    const stranger = await call(signInRoute, { phone: "38087272", password: "owner-password", deviceId: "mizan-owner-pc", businessId: COMPANY, deviceToken: "a-guessed-token-000000" });
    expect(stranger).toEqual({ status: 403, body: { error: "unknown_device" } });
  });
});

describe("the company's people", () => {
  async function ownerToken() {
    const answer = await call(signInRoute, { phone: "38087272", password: "owner-password", deviceId: "mizan-owner-pc", businessId: COMPANY, deviceToken: DEVICE_TOKEN });
    return answer.body.memberToken as string;
  }

  it("lets the owner invite a cashier, who sets her password and signs in on the shop's computer", async () => {
    const token = await ownerToken();
    const invited = await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: token, action: "invite", member: { name: "Aminetou", phone: "44 55 66 77", role: "caissier" } });
    expect(invited.status).toBe(200);
    expect(invited.body.members).toContainEqual({ id: expect.any(String), name: "Aminetou", phone: "44556677", role: "caissier", active: true, joined: false });

    /* Nobody else can claim the number before she does; and she cannot claim one she was not invited with. */
    expect((await call(signInRoute, { phone: "99887766", password: "whatever-long", create: true, deviceId: "mizan-shop-pc" })).body).toEqual({ error: "no_invitation" });

    const first = await call(signInRoute, { phone: "44556677", password: "aminetou2026", create: true, deviceId: "mizan-shop-pc", businessId: COMPANY, deviceToken: "shop-pc-token-0000000" });
    expect(first.status).toBe(200);
    expect(first.body.member).toMatchObject({ name: "Aminetou", role: "caissier", joined: true });

    /* Her password is hers now: the first-time path is closed. */
    expect((await call(signInRoute, { phone: "44556677", password: "another-one", create: true, deviceId: "mizan-shop-pc" })).body).toEqual({ error: "no_invitation" });
    expect((await call(signInRoute, { phone: "44556677", password: "aminetou2026", deviceId: "mizan-shop-pc" })).status).toBe(200);
  });

  it("lets only an administrator change anyone, and signs out someone removed", async () => {
    const owner = await ownerToken();
    await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "invite", member: { name: "Aminetou", phone: "44556677", role: "caissier" } });
    const first = await call(signInRoute, { phone: "44556677", password: "aminetou2026", create: true, deviceId: "mizan-shop-pc", businessId: COMPANY, deviceToken: "shop-pc-token-0000000" });
    const cashier = first.body.memberToken as string;

    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-shop-pc", memberToken: cashier, action: "list" })).status).toBe(200);
    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-shop-pc", memberToken: cashier, action: "invite", member: { name: "X", phone: "22334455", role: "admin" } })).body).toEqual({ error: "not_admin" });
    /* A token used from another computer is refused. */
    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: cashier, action: "list" })).body).toEqual({ error: "signed_out" });

    const id = (first.body.member as Row).id as string;
    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "remove", member: { id } })).status).toBe(200);
    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-shop-pc", memberToken: cashier, action: "list" })).body).toEqual({ error: "signed_out" });
    expect((await call(signInRoute, { phone: "44556677", password: "aminetou2026", deviceId: "mizan-shop-pc" })).body).toEqual({ error: "no_company" });
  });

  it("never lets the last administrator go", async () => {
    const owner = await ownerToken();
    expect((await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "update", member: { id: "33333333-3333-4333-8333-333333333333", role: "comptable" } })).body).toEqual({ error: "last_admin" });
  });
});

describe("a password the administrateur gives, and signing in by name", () => {
  async function ownerToken() {
    const answer = await call(signInRoute, { phone: "38087272", password: "owner-password", deviceId: "mizan-owner-pc", businessId: COMPANY, deviceToken: DEVICE_TOKEN });
    return answer.body.memberToken as string;
  }
  const shopPc = { deviceId: "mizan-shop-pc", businessId: COMPANY, deviceToken: "shop-pc-token-0000000" };

  it("lets the person sign in at once with the password he was given, by phone or by name", async () => {
    const owner = await ownerToken();
    const added = await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "invite", member: { name: "Sarra", phone: "12345678", role: "comptable", password: "sarra-2026" } });
    expect(added.status).toBe(200);
    expect(added.body.members).toContainEqual(expect.objectContaining({ name: "Sarra", role: "comptable", joined: true }));

    expect((await call(signInRoute, { phone: "12 34 56 78", password: "sarra-2026", ...shopPc })).body.member).toMatchObject({ name: "Sarra" });
    expect((await call(signInRoute, { phone: "  sarra ", password: "sarra-2026", ...shopPc })).body.member).toMatchObject({ name: "Sarra" });
    expect((await call(signInRoute, { phone: "Sarra", password: "wrong-one", ...shopPc })).body).toEqual({ error: "wrong_password" });
    expect((await call(signInRoute, { phone: "Personne", password: "sarra-2026", ...shopPc })).body).toEqual({ error: "wrong_password" });
    /* A name means nothing on a computer that belongs to no company yet. */
    expect((await call(signInRoute, { phone: "Sarra", password: "sarra-2026", deviceId: "mizan-new-pc" })).body).toEqual({ error: "use_phone" });

    /* The administrateur gives her a new one; the old one stops working. */
    const sarra = (added.body.members as Row[]).find((one) => one.name === "Sarra")!;
    await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "update", member: { id: sarra.id, password: "nouveau-2026" } });
    expect((await call(signInRoute, { phone: "Sarra", password: "sarra-2026", ...shopPc })).body).toEqual({ error: "wrong_password" });
    expect((await call(signInRoute, { phone: "Sarra", password: "nouveau-2026", ...shopPc })).status).toBe(200);
  });

  it("asks for the phone when two people have the same name", async () => {
    const owner = await ownerToken();
    await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "invite", member: { name: "Mohamed", phone: "22000001", role: "caissier", password: "first-2026" } });
    await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "invite", member: { name: "Mohamed", phone: "22000002", role: "caissier", password: "second-2026" } });
    expect((await call(signInRoute, { phone: "Mohamed", password: "first-2026", ...shopPc })).body).toEqual({ error: "name_ambiguous" });
    expect((await call(signInRoute, { phone: "22000002", password: "second-2026", ...shopPc })).status).toBe(200);
  });

  it("never changes the password of someone who owns another company", async () => {
    const owner = await ownerToken();
    tables.businesses.push({ id: "44444444-4444-4444-8444-444444444444", name_latin: "Other", pack: "mizan", owner_id: "other-owner" });
    accounts.push({ id: "other-owner", email: loginForMizan("33445566"), password: "his-own-password" });
    const added = await call(membersRoute, { businessId: COMPANY, deviceId: "mizan-owner-pc", memberToken: owner, action: "invite", member: { name: "Brahim", phone: "33445566", role: "commercial", password: "imposed-2026" } });
    expect(added.body.passwordKept).toBe(true);
    expect((await call(signInRoute, { phone: "33445566", password: "his-own-password", ...shopPc })).status).toBe(200);
    expect((await call(signInRoute, { phone: "33445566", password: "imposed-2026", ...shopPc })).body).toEqual({ error: "wrong_password" });
  });
});
