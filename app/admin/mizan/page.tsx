import Link from "next/link";
import type { ReactNode } from "react";
import { formatMoney } from "@/app-ui";
import { wordFor } from "@/builder/admin/copy";
import { panelCopy } from "@/builder/admin/copy-panel";
import { adminGate } from "@/builder/admin/guard";
import { adminWords } from "@/builder/admin/language";
import { LiveRefresh } from "@/builder/admin/live";
import { loadMizan } from "@/builder/admin/mizan";
import { AdminNav } from "@/builder/admin/nav";
import { ago } from "@/builder/admin/overview-math";
import { SettingField } from "@/builder/admin/settings-form";
import { MIZAN_LENGTHS, mizanPriceKey, shapeOf } from "@/builder/admin/settings-model";
import { AdminSignIn } from "@/builder/admin/sign-in";
import { StatusBadge } from "@/builder/admin/status-badge";
import { adminClient } from "@/builder/db/server";

/*
 * Mizan, OUAQT's second product, on a page of its own: its companies and
 * where they stand, its money, its users and downloads, and every setting
 * that is Mizan's alone, editable here (Elboumby, 2026-12-01). Diwan keeps
 * the overview, the statistics and the main settings page.
 */

/* Mizan's own settings, in the order they are shown after its prices. */
const MIZAN_SETTINGS = ["mizan_trial_days", "mizan_max_devices", "mizan_installer_windows_url", "mizan_installer_mac_url", "mizan_installer_mac_intel_url"];
const ROLES = ["admin", "comptable", "commercial", "caissier"];

export default async function MizanAdminPage() {
  const gate = await adminGate();
  const { lang, t, locale } = await adminWords();
  if (!gate.allowed) return <AdminSignIn reason={gate.reason} />;

  const supabase = adminClient();
  if (!supabase) return <p className="text-base">{t.noDatabase}</p>;

  const now = new Date();
  const priceKeys = MIZAN_LENGTHS.map(mizanPriceKey);
  const [data, { data: settings }] = await Promise.all([
    loadMizan(supabase, now),
    supabase.from("settings").select("key, value, description").in("key", [...priceKeys, ...MIZAN_SETTINGS]),
  ]);

  const p = t.mizan.page;
  const w = panelCopy[lang].settings;
  const number = new Intl.NumberFormat(locale);
  const money = (amount: number) => formatMoney(amount, lang);
  const date = (value: string) => new Date(value).toLocaleDateString(locale);
  const byKey = new Map((settings ?? []).map((one) => [one.key as string, one]));

  const field = (key: string, label?: string) => {
    const row = byKey.get(key);
    if (!row) return null;
    return (
      <SettingField
        key={key}
        settingKey={key}
        shape={shapeOf(key, row.value)}
        stored={row.value}
        label={label ?? w.labels[key] ?? key}
        hint={w.hints[key] ?? null}
        words={w}
      />
    );
  };

  const figures: { label: string; value: string; sub?: string; href?: string }[] = [
    { label: p.companies, value: number.format(data.figures.companies), href: "/admin/clients?p=mizan" },
    { label: p.paying, value: number.format(data.figures.paying), href: "/admin/clients?p=mizan" },
    { label: p.newWeek, value: number.format(data.figures.newWeek), sub: `${p.newMonth}: ${number.format(data.figures.newMonth)}` },
    { label: p.revenueMonth, value: money(data.figures.revenueMonth), sub: `${p.revenueTotal}: ${money(data.figures.revenueTotal)}` },
    { label: p.pending, value: number.format(data.figures.pending), href: "/admin/paiements" },
    { label: p.users, value: number.format(data.figures.users) },
    { label: p.computers, value: number.format(data.figures.computers) },
    { label: p.downloads30, value: number.format(data.figures.downloads30), sub: `${p.downloadsTotal}: ${number.format(data.figures.downloadsTotal)} · ${p.downloadsNote}` },
  ];

  const statusRows: [string, number][] = [
    ...(["trial", "active", "renewal_due", "expired", "suspended"] as const).map((group) => [t.overview.tiles[group], data.statuses[group]] as [string, number]),
    [t.clients.noLicence, data.statuses.none],
  ];
  const roleRows: [string, number][] = ROLES.map((role) => [wordFor(t.mizan.roles, role), data.roles[role] ?? 0]);
  const planRows: [string, number][] = Object.entries(data.plans)
    .sort((a, b) => b[1] - a[1])
    .map(([plan, count]) => [wordFor(t.plans, plan), count]);

  return (
    <>
      <AdminNav current="/admin/mizan" staff={gate.staff.name ?? t.staffFallback} />
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">{p.title}</h1>
        <LiveRefresh drawnAt={now.toISOString()} words={{ live: t.overview.live, refresh: t.overview.refresh }} locale={locale} />
      </div>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{p.intro}</p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">{p.figures}</h2>
      <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {figures.map((one) => {
          const body = (
            <>
              <span className="block text-sm text-muted-foreground">{one.label}</span>
              <span className="mt-2 block truncate text-2xl font-semibold tracking-tight text-foreground">{one.value}</span>
              {one.sub ? <span className="mt-1 block text-sm text-muted-foreground">{one.sub}</span> : null}
            </>
          );
          return (
            <li key={one.label} className="rounded-2xl border border-border bg-surface p-5">
              {one.href ? (
                <Link href={one.href} className="block hover:opacity-80">
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title={p.statusTitle}>
          <Bars rows={statusRows} number={number} />
        </Card>
        <Card title={p.rolesTitle}>
          <Bars rows={roleRows} number={number} />
        </Card>
        <Card title={p.plansTitle}>{planRows.length ? <Bars rows={planRows} number={number} /> : <p className="text-sm text-muted-foreground">{p.none}</p>}</Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title={p.latestTitle} more={{ href: "/admin/clients?p=mizan", label: p.allClients }}>
          {data.latest.length === 0 ? (
            <p className="text-sm text-muted-foreground">{p.none}</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.latest.map((company) => (
                <li key={company.id}>
                  <Link href={`/admin/clients/${company.id}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 hover:bg-muted/40">
                    <span className="min-w-0 text-[15px] text-foreground">
                      <span className="font-semibold">{company.name}</span>
                      {company.nameArabic ? (
                        <bdi dir="rtl" lang="ar" className="ms-2 text-muted-foreground">
                          {company.nameArabic}
                        </bdi>
                      ) : null}
                      <span className="block text-sm text-muted-foreground">
                        {ago(company.createdAt, now, lang)} · {number.format(company.members)} {p.users.toLowerCase()}
                      </span>
                    </span>
                    <StatusBadge status={company.status} label={company.status ? t.overview.tiles[company.status] : t.clients.noLicence} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title={p.paymentsTitle} more={{ href: "/admin/paiements", label: p.allPayments }}>
          {data.payments.length === 0 ? (
            <p className="text-sm text-muted-foreground">{p.none}</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.payments.map((payment) => (
                <li key={payment.id}>
                  <Link href={`/admin/paiements/${payment.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 hover:bg-muted/40">
                    <span className="text-[15px] text-foreground">
                      <span className="font-semibold">{money(payment.amount)}</span>
                      <span className="text-muted-foreground"> · {wordFor(t.plans, payment.plan)} · {payment.businessName}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {wordFor(t.client.paymentStatuses, payment.status)} · {date(payment.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <section id="reglages" className="mt-4 scroll-mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-foreground">{p.settingsTitle}</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">{p.settingsIntro}</p>
        <h3 className="mt-6 text-base font-semibold text-foreground">{t.mizan.pricesTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t.mizan.pricesIntro}</p>
        <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {MIZAN_LENGTHS.map((length) => field(mizanPriceKey(length), `${t.mizan.pricesTitle} · ${t.mizan.lengths[length]}`))}
        </div>
        <div className="mt-6 grid gap-x-8 gap-y-6 border-t border-border pt-6 sm:grid-cols-2">{MIZAN_SETTINGS.map((key) => field(key))}</div>
      </section>
    </>
  );
}

function Card({ title, more, children }: { title: string; more?: { href: string; label: string }; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {more ? (
          <Link href={more.href} className="text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground">
            {more.label}
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/* A count per line, with a bar against the largest, for a glance. */
function Bars({ rows, number }: { rows: [string, number][]; number: Intl.NumberFormat }) {
  const max = Math.max(1, ...rows.map(([, count]) => count));
  return (
    <ul className="space-y-3">
      {rows.map(([label, count]) => (
        <li key={label}>
          <div className="flex items-baseline justify-between gap-3 text-[15px]">
            <span className="text-foreground">{label}</span>
            <span className="tabular-nums text-muted-foreground">{number.format(count)}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-foreground/70" style={{ width: `${(count / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
