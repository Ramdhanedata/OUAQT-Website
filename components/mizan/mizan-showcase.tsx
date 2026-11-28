import { Laptop } from "@/components/home/devices";
import { MizanMark } from "@/components/product-logo";
import type { Locale } from "@/lib/i18n/config";
import { BookOpenCheck } from "lucide-react";
import type { CSSProperties } from "react";

/*
 * Mizan's picture under the opening, made to sit where Diwan's computer and
 * phone sit: a validated invoice on the computer, and the same invoice
 * printed beside it. Mizan has no phone version, so no phone is drawn.
 *
 * The screen is drawn here, in Mizan's own layout (white cards with thin
 * borders, one blue for what is selected, underlined tabs, a light sidebar),
 * on sample data, until real screenshots of Mizan replace it. Every size is
 * in cqw, a hundredth of the screen's width, so it scales like a picture.
 */

type Words = {
  company: string;
  nav: string[];
  active: number;
  title: string;
  status: string;
  tabs: string[];
  client: string;
  clientName: string;
  date: string;
  cols: string[];
  lines: { label: string; qty: string; price: string; total: string }[];
  ht: string;
  vat: string;
  ttc: string;
  paid: string;
  entry: string;
  entryLines: { account: string; label: string; debit: string; credit: string }[];
  paperTitle: string;
  paperStamp: string;
};

const LINES = (ciment: string, fer: string, transport: string) => [
  { label: ciment, qty: "40", price: "350,00", total: "14 000,00" },
  { label: fer, qty: "10", price: "1 200,00", total: "12 000,00" },
  { label: transport, qty: "1", price: "2 500,00", total: "2 500,00" },
];

const ENTRY = (client: string, sales: string, vat: string) => [
  { account: "411", label: client, debit: "33 060,00", credit: "" },
  { account: "701", label: sales, debit: "", credit: "28 500,00" },
  { account: "4457", label: vat, debit: "", credit: "4 560,00" },
];

const WORDS: Record<Locale, Words> = {
  fr: {
    company: "Société Ennour",
    nav: ["Tableau de bord", "Ventes", "Achats", "Stock", "Trésorerie", "Comptabilité", "Tiers"],
    active: 1,
    title: "Facture FA2026-0012",
    status: "Validée",
    tabs: ["Lignes", "Règlements", "Écriture"],
    client: "Client",
    clientName: "Entreprise Al Amane",
    date: "28/11/2026",
    cols: ["Article", "Qté", "P.U. HT", "Total HT"],
    lines: LINES("Ciment 50 kg", "Fer à béton 12 mm", "Transport"),
    ht: "Total HT",
    vat: "TVA 16 %",
    ttc: "Total TTC",
    paid: "Réglée par Bankily",
    entry: "Écriture passée automatiquement",
    entryLines: ENTRY("Clients", "Ventes", "TVA collectée"),
    paperTitle: "FACTURE",
    paperStamp: "PAYÉE",
  },
  en: {
    company: "Ennour Company",
    nav: ["Dashboard", "Sales", "Purchases", "Stock", "Cash & bank", "Accounting", "Clients & suppliers"],
    active: 1,
    title: "Invoice FA2026-0012",
    status: "Validated",
    tabs: ["Lines", "Payments", "Entry"],
    client: "Client",
    clientName: "Al Amane Company",
    date: "28/11/2026",
    cols: ["Item", "Qty", "Unit price", "Total excl. VAT"],
    lines: LINES("Cement 50 kg", "Rebar 12 mm", "Delivery"),
    ht: "Total excl. VAT",
    vat: "VAT 16%",
    ttc: "Total incl. VAT",
    paid: "Paid by Bankily",
    entry: "Entry written automatically",
    entryLines: ENTRY("Clients", "Sales", "VAT collected"),
    paperTitle: "INVOICE",
    paperStamp: "PAID",
  },
  ar: {
    company: "شركة النور",
    nav: ["لوحة القيادة", "المبيعات", "المشتريات", "المخزون", "الخزينة", "المحاسبة", "الزبناء والموردون"],
    active: 1,
    title: "فاتورة FA2026-0012",
    status: "مصادق عليها",
    tabs: ["السطور", "المدفوعات", "القيد"],
    client: "الزبون",
    clientName: "مؤسسة الأمان",
    date: "28/11/2026",
    cols: ["المادة", "الكمية", "سعر الوحدة", "المجموع دون رسوم"],
    lines: LINES("إسمنت 50 كغ", "حديد تسليح 12 مم", "النقل"),
    ht: "المجموع دون رسوم",
    vat: "الضريبة 16%",
    ttc: "المجموع مع الرسوم",
    paid: "سُدّدت عبر بنكيلي",
    entry: "قيد سُجّل تلقائيا",
    entryLines: ENTRY("الزبناء", "المبيعات", "الضريبة المحصلة"),
    paperTitle: "فاتورة",
    paperStamp: "مدفوعة",
  },
};

const BLUE = "#2E9BE6";
const INK = "#16181d";
const MUTED = "#6b7280";
const LINE = "#e6e8ec";

/* A size in hundredths of the screen's width. */
/* Sized up so the sample fills the screen the way a real one does. */
const cq = (n: number) => `${(n * 1.32).toFixed(2)}cqw`;

function Money({ value, strong }: { value: string; strong?: boolean }) {
  return (
    <bdi dir="ltr" style={{ fontVariantNumeric: "tabular-nums", fontWeight: strong ? 700 : 500, whiteSpace: "nowrap" }}>
      {value} MRU
    </bdi>
  );
}

function Screen({ w }: { w: Words }) {
  const card: CSSProperties = { background: "#fff", border: `1px solid ${LINE}`, borderRadius: cq(0.8) };
  return (
    /* The outer box is the container; the sizes inside are hundredths of its width. */
    <div className="[container-type:inline-size]">
    <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "#f5f6f8", color: INK, fontSize: cq(1.15), lineHeight: 1.35 }}>
      <div style={{ display: "flex", height: "100%" }}>
        {/* Sidebar */}
        <div style={{ width: cq(17), background: "#fff", borderInlineEnd: `1px solid ${LINE}`, padding: `${cq(1.6)} 0` }}>
          <div style={{ display: "flex", alignItems: "center", gap: cq(0.8), padding: `0 ${cq(1.4)}`, fontWeight: 700, fontSize: cq(1.3) }}>
            <span style={{ width: cq(2.2), height: cq(2.2), display: "inline-flex" }}><MizanMark className="h-full w-full" /></span>
            {w.company}
          </div>
          <div style={{ marginTop: cq(2) }}>
            {w.nav.map((item, i) => (
              <div
                key={item}
                style={{
                  padding: `${cq(0.75)} ${cq(1.4)}`,
                  color: i === w.active ? INK : MUTED,
                  fontWeight: i === w.active ? 600 : 400,
                  borderInlineStart: `${cq(0.25)} solid ${i === w.active ? BLUE : "transparent"}`,
                  background: i === w.active ? "#eef6fd" : "transparent",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Document */}
        <div style={{ flex: 1, padding: cq(1.8), display: "flex", flexDirection: "column", gap: cq(1.2), minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: cq(1) }}>
              <span style={{ fontSize: cq(1.8), fontWeight: 700 }}>{w.title}</span>
              <span style={{ fontSize: cq(0.95), color: "#15803d", background: "#e8f6ec", borderRadius: 999, padding: `${cq(0.2)} ${cq(0.8)}` }}>{w.status}</span>
            </div>
            <span style={{ color: MUTED }}>
              {w.client} · <span style={{ color: INK, fontWeight: 600 }}>{w.clientName}</span> · <bdi dir="ltr">{w.date}</bdi>
            </span>
          </div>

          <div style={{ display: "flex", gap: cq(2), borderBottom: `1px solid ${LINE}` }}>
            {w.tabs.map((tab, i) => (
              <span key={tab} style={{ paddingBottom: cq(0.6), color: i === 0 ? INK : MUTED, fontWeight: i === 0 ? 600 : 400, borderBottom: `${cq(0.2)} solid ${i === 0 ? BLUE : "transparent"}`, marginBottom: -1 }}>
                {tab}
              </span>
            ))}
          </div>

          <div style={{ ...card, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2.4fr 0.6fr 1.1fr 1.2fr", columnGap: cq(1), padding: `${cq(0.8)} ${cq(1.2)}`, color: MUTED, fontSize: cq(1), borderBottom: `1px solid ${LINE}` }}>
              {w.cols.map((col, i) => (
                <span key={col} style={{ textAlign: i === 0 ? "start" : "end" }}>{col}</span>
              ))}
            </div>
            {w.lines.map((line) => (
              <div key={line.label} style={{ display: "grid", gridTemplateColumns: "2.4fr 0.6fr 1.1fr 1.2fr", columnGap: cq(1), padding: `${cq(0.85)} ${cq(1.2)}`, borderBottom: `1px solid ${LINE}` }}>
                <span>{line.label}</span>
                <span style={{ textAlign: "end" }}><bdi dir="ltr">{line.qty}</bdi></span>
                <span style={{ textAlign: "end" }}><Money value={line.price} /></span>
                <span style={{ textAlign: "end" }}><Money value={line.total} /></span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: cq(1.4), alignItems: "stretch" }}>
            <div style={{ ...card, flex: 1.25, padding: cq(1.2) }}>
              <div style={{ color: MUTED, fontSize: cq(1) }}>{w.entry}</div>
              {w.entryLines.map((row) => (
                <div key={row.account} style={{ display: "grid", gridTemplateColumns: "0.6fr 1.6fr 1fr 1fr", columnGap: cq(0.8), marginTop: cq(0.6), fontSize: cq(1.05) }}>
                  <bdi dir="ltr" style={{ color: BLUE, fontWeight: 600 }}>{row.account}</bdi>
                  <span>{row.label}</span>
                  <span style={{ textAlign: "end" }}>{row.debit ? <Money value={row.debit} /> : null}</span>
                  <span style={{ textAlign: "end" }}>{row.credit ? <Money value={row.credit} /> : null}</span>
                </div>
              ))}
            </div>
            <div style={{ ...card, flex: 1, padding: cq(1.2), display: "flex", flexDirection: "column", gap: cq(0.5) }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: MUTED }}><span>{w.ht}</span><Money value="28 500,00" /></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: MUTED }}><span>{w.vat}</span><Money value="4 560,00" /></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: cq(1.45), marginTop: cq(0.3) }}><span style={{ fontWeight: 700 }}>{w.ttc}</span><Money value="33 060,00" strong /></div>
              <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: cq(0.6), color: "#15803d", fontWeight: 600 }}>
                <span style={{ width: cq(0.9), height: cq(0.9), borderRadius: 999, background: "#16a34a", display: "inline-block" }} />
                {w.paid}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

function Paper({ w }: { w: Words }) {
  return (
    <div className="[container-type:inline-size]">
    <div
      style={{ aspectRatio: "1 / 1.414", overflow: "hidden", background: "#fff", color: INK, borderRadius: "1.5cqw", boxShadow: "0 30px 60px -25px rgba(10,10,10,0.45), 0 0 0 1px rgba(10,10,10,0.06)", padding: "8cqw", fontSize: "4.2cqw", position: "relative" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: "4.6cqw" }}>{w.company}</span>
        <span style={{ width: "7cqw", height: "7cqw", display: "inline-flex" }}><MizanMark className="h-full w-full" /></span>
      </div>
      <div style={{ marginTop: "8cqw", fontWeight: 800, letterSpacing: "0.08em", fontSize: "6cqw" }}>{w.paperTitle}</div>
      <bdi dir="ltr" style={{ color: MUTED }}>FA2026-0012</bdi>
      <div style={{ marginTop: "6cqw", color: MUTED }}>{w.clientName}</div>
      <div style={{ marginTop: "6cqw", borderTop: `1px solid ${LINE}` }}>
        {w.lines.map((line) => (
          <div key={line.label} style={{ display: "flex", justifyContent: "space-between", gap: "3cqw", padding: "2.6cqw 0", borderBottom: `1px solid ${LINE}` }}>
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{line.label}</span>
            <bdi dir="ltr" style={{ whiteSpace: "nowrap" }}>{line.total}</bdi>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "5cqw", fontWeight: 700, fontSize: "5cqw" }}>
        <span>{w.ttc}</span>
        <bdi dir="ltr">33 060,00</bdi>
      </div>
      <span
        style={{ position: "absolute", insetInlineEnd: "9cqw", bottom: "12cqw", transform: "rotate(-12deg)", border: "0.8cqw solid #16a34a", color: "#16a34a", borderRadius: "2cqw", padding: "1.5cqw 4cqw", fontWeight: 800, letterSpacing: "0.1em", fontSize: "5.5cqw", opacity: 0.85 }}
      >
        {w.paperStamp}
      </span>
    </div>
    </div>
  );
}

export function MizanShowcase({ lang, chip }: { lang: Locale; chip: string }) {
  const w = WORDS[lang];
  return (
    <div className="relative mx-auto max-w-5xl pb-[4%] ps-[12%] sm:ps-[11%]">
      <Laptop>
        <Screen w={w} />
      </Laptop>
      {/* The printed invoice, where Diwan's picture has its phone. */}
      <div className="absolute bottom-0 start-0 w-[26%] max-w-[230px] sm:w-[22%]">
        <Paper w={w} />
      </div>
      <p className="absolute -top-4 end-[4%] inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-card ring-4 ring-background sm:-top-5 sm:text-base">
        <BookOpenCheck className="h-4 w-4" />
        {chip}
      </p>
    </div>
  );
}
