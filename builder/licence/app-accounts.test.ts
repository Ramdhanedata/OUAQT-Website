import { beforeEach, describe, expect, it, vi } from "vitest";

/*
 * Accounts made from inside Diwan and Mizan (2026-11-30), through the real
 * routes and the real shop and company making, over a small database held in
 * memory. Supabase's own password check is played by a list of accounts.
 */

type Row = Record<string, unknown>;
let tables: Record<string, Row[]> = {};
let accounts: { id: string; email: string; password: string }[] = [];
let uploads: string[] = [];

function from(table: string) {
  const filters: ((row: Row) => boolean)[] = [];
  let mode: "select" | "insert" | "update" | "delete" = "select";
  let patch: Row = {};
  let limit: number | null = null;
  let inserted: Row[] = [];
  const run = async () => {
    const rows = (tables[table] ?? []).filter((row) => filters.every((keep) => keep(row)));
    if (mode === "insert") return { data: inserted, error: null };
    if (mode === "update") {
      rows.forEach((row) => Object.assign(row, patch));
      return { data: null, error: null };
    }
    if (mode === "delete") {
      tables[table] = (tables[table] ?? []).filter((row) => !rows.includes(row));
      return { data: null, error: null };
    }
    return { data: limit === null ? rows : rows.slice(0, limit), error: null, count: rows.length };
  };
  const builder = {
    select() {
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
    neq(key: string, value: unknown) {
      filters.push((row) => row[key] !== value);
      return builder;
    },
    in(key: string, values: unknown[]) {
      filters.push((row) => values.includes(row[key]));
      return builder;
    },
    gte() {
      return builder;
    },
    lt() {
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
      inserted = (Array.isArray(value) ? value : [value]).map((one) => ({ id: crypto.randomUUID(), ...one }));
      (tables[table] ??= []).push(...inserted);
      return builder;
    },
    upsert(value: Row) {
      mode = "insert";
      inserted = [{ id: crypto.randomUUID(), ...value }];
      (tables[table] ??= []).push(...inserted);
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
    async single() {
      return builder.maybeSingle();
    },
    then(resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) {
      return run().then(resolve, reject);
    },
  };
  return builder;
}

const fakeDb = {
  from,
  storage: {
    from: () => ({
      upload: async (path: string) => {
        uploads.push(path);
        return { data: {}, error: null };
      },
    }),
  },
  auth: {
    admin: {
      createUser: async ({ email, password }: { email: string; password: string }) => {
        if (accounts.some((one) => one.email === email)) return { data: null, error: { message: "A user with this email address has already been registered", status: 422 } };
        const id = crypto.randomUUID();
        accounts.push({ id, email, password });
        return { data: { user: { id } }, error: null };
      },
    },
  },
};

vi.mock("server-only", () => ({}));
vi.mock("@/builder/db/server", () => ({ adminClient: () => fakeDb }));
vi.mock("@/builder/db/audit", () => ({ audit: async () => undefined }));
vi.mock("@/builder/db/env", () => ({ supabaseUrl: "http://db", supabaseAnonKey: "anon" }));
vi.mock("@/builder/db/settings", () => ({ getPublicSettings: async () => ({ launch_clients_limit: 0, launch_price_freeze_years: null }) }));
vi.mock("@/builder/serial/cipher", () => ({
  serialSecretIsSet: () => true,
  encryptSerial: async (serial: string) => `cipher:${serial}`,
  decryptSerial: async (stored: string) => stored.replace("cipher:", ""),
}));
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

const { POST: mizanRegister } = await import("@/app/api/mizan/register/route");
const { POST: shopRegister } = await import("@/app/api/builder/register/route");

async function call(route: (request: Request) => Promise<Response>, body: Row) {
  const response = await route(new Request("http://localhost/api", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }));
  return { status: response.status, body: (await response.json()) as Row };
}

beforeEach(() => {
  tables = {};
  accounts = [];
  uploads = [];
});

describe("Mizan makes its company from the app", () => {
  const company = { name: "Sahel Distribution", language: "fr" };

  it("makes the account, the company and its serial, with the owner as administrateur", async () => {
    const made = await call(mizanRegister, { ...company, account: { phone: "38 08 72 72", password: "owner-2026", create: true } });
    expect(made.status).toBe(200);
    expect(made.body.created).toBe(true);
    expect(typeof made.body.serial).toBe("string");
    expect(tables.businesses).toEqual([expect.objectContaining({ pack: "mizan", name_latin: "Sahel Distribution" })]);
    expect(tables.mizan_members).toEqual([expect.objectContaining({ phone: "38087272", role: "admin" })]);
    expect(tables.licences).toEqual([expect.objectContaining({ plan: "trial", starts_at: null })]);
  });

  it("gives back the same company to an owner who comes again, and refuses another password", async () => {
    const first = await call(mizanRegister, { ...company, account: { phone: "38087272", password: "owner-2026", create: true } });
    const again = await call(mizanRegister, { ...company, account: { phone: "38087272", password: "owner-2026", create: false } });
    expect(again.body).toEqual({ serial: first.body.serial, created: false });
    expect((await call(mizanRegister, { ...company, account: { phone: "38087272", password: "someone-else", create: true } })).body).toEqual({ error: "account_exists" });
    expect((await call(mizanRegister, { ...company, account: { phone: "38087272", password: "wrong", create: false } })).body).toEqual({ error: "wrong_password" });
    expect(tables.businesses).toHaveLength(1);
  });

  it("asks for a real phone and a long enough password", async () => {
    expect((await call(mizanRegister, { ...company, account: { phone: "Sahel SARL", password: "owner-2026", create: true } })).status).toBe(400);
    expect((await call(mizanRegister, { ...company, account: { phone: "38087272", password: "short", create: true } })).body).toEqual({ error: "password_short" });
  });
});

describe("Diwan makes its shop from the app", () => {
  const shop = { pack: "pharmacy", language: "fr", business: { nameLatin: "Pharmacie El Amal", phone: "44 98 76 54", address: "Zouérate" } };
  const png = `data:image/png;base64,${Buffer.from("logo").toString("base64")}`;

  it("makes the account and the shop for the trade chosen, with its logo", async () => {
    const made = await call(shopRegister, { ...shop, logo: { colour: png, mono: png }, account: { phone: "44987654", password: "pharma-2026", create: true } });
    expect(made.status).toBe(200);
    expect(tables.businesses).toEqual([expect.objectContaining({ pack: "pharmacy", name_latin: "Pharmacie El Amal", receipt_address: "Zouérate" })]);
    expect(tables.configurations).toHaveLength(1);
    expect(uploads).toHaveLength(2);
    expect(tables.logos).toEqual([expect.objectContaining({ business_id: (tables.businesses[0] as Row).id })]);
  });

  it("keeps a Diwan account and a Mizan account apart", async () => {
    await call(shopRegister, { ...shop, account: { phone: "44987654", password: "pharma-2026", create: true } });
    /* The same phone may also own a Mizan company: a separate login. */
    const mizan = await call(mizanRegister, { name: "Pharmacie El Amal SARL", language: "fr", account: { phone: "44987654", password: "mizan-2026", create: true } });
    expect(mizan.status).toBe(200);
    expect(tables.businesses.map((one) => one.pack).sort()).toEqual(["mizan", "pharmacy"]);
  });

  it("opens a shop with every field left empty, on a login of its own", async () => {
    const made = await call(shopRegister, { pack: "hotel", language: "ar", business: {}, account: { create: true } });
    expect(made.status).toBe(200);
    expect(typeof made.body.serial).toBe("string");
    expect(tables.businesses).toEqual([expect.objectContaining({ pack: "hotel", name_latin: "محلي" })]);
    expect(accounts).toHaveLength(1);
    expect(accounts[0].email).toMatch(/^shop-/);
  });

  it("takes a short number and a short password, and the same ones sign him in again", async () => {
    const made = await call(shopRegister, { ...shop, account: { phone: "365650", password: "12", create: true } });
    expect(made.status).toBe(200);
    expect(accounts[0].email).toMatch(/^365650@/);
    const again = await call(shopRegister, { ...shop, account: { phone: "365650", password: "12", create: false } });
    expect(again.body).toEqual({ serial: made.body.serial, created: false });
  });

  it("keeps a phone without a password for the receipts only", async () => {
    const made = await call(shopRegister, { ...shop, account: { phone: "44987654", password: "", create: true } });
    expect(made.status).toBe(200);
    expect(accounts[0].email).toMatch(/^shop-/);
    expect(tables.businesses).toEqual([expect.objectContaining({ name_latin: "Pharmacie El Amal" })]);
  });

  it("still needs the phone and the password to sign in to a shop he has", async () => {
    expect((await call(shopRegister, { ...shop, account: { phone: "", password: "", create: false } })).status).toBe(400);
  });

  it("signs in an owner who has no shop yet without making one", async () => {
    expect((await call(shopRegister, { ...shop, account: { phone: "44987654", password: "pharma-2026", create: false } })).body).toEqual({ error: "wrong_password" });
  });
});
