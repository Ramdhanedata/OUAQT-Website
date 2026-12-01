import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { mizanSoftwareData } from "@/lib/seo/products";
import { MizanDownloadButtons } from "@/components/mizan/downloads";
import { Faq } from "@/components/home/faq";
import { MizanAudience, MizanFeatures, MizanFlow, MizanPricing } from "@/components/mizan/mizan-more";
import { MessageCircle } from "lucide-react";
import { Why } from "@/components/home/why";
import { MizanCta, MizanDemo, MizanHero, MizanImpact, MizanStart } from "@/components/mizan/mizan-sections";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fill } from "@/lib/utils";
import { getPublicSettings } from "@/builder/db/settings";
import { organization } from "@/lib/data/contact";
import { mizanDownloads, mizanPrices } from "@/lib/data/products";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { getDictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor } from "@/lib/i18n/metadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  return pageMetadata(params.lang, dict, {
    title: dict.meta.mizanTitle,
    description: dict.meta.mizanDescription,
    alternates: alternatesFor(params.lang, "/mizan"),
  });
}

/*
 * Mizan's own page: what it does, what it costs, and where to download it.
 *
 * A company downloads Mizan here and makes its account in Mizan itself on
 * first launch (2026-11-30): the company's name, a phone and a password.
 * A free trial, then the month or a longer length, with no activation fee
 * (0046). Paid by
 * Bankily or another app on /payer, like Diwan. The WhatsApp button is for
 * questions. An installer address that is still empty shows "coming soon" in place of
 * its button, never a link that leads nowhere. There are three installers,
 * Windows, Mac with an Apple chip and Intel Mac, and the visitor's own
 * computer gets its one first (components/mizan/downloads.tsx).
 */
export default async function MizanPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const m = dict.mizanPage;
  const settings = await getPublicSettings();
  const prices = mizanPrices(settings, params.lang);
  const files = mizanDownloads(settings);
  const anyFile = Boolean(files.windows || files.macApple || files.macIntel);
  const whatsappBase = settings?.support_whatsapp ? `https://wa.me/${settings.support_whatsapp.replace(/\D/g, "")}` : organization.whatsappUrl;
  const whatsapp = `${whatsappBase}?text=${encodeURIComponent(m.whatsappMessage)}`;
  /* The live demo shows only once its web build is in public/mizan-demo. */
  const hasDemo = existsSync(join(process.cwd(), "public", "mizan-demo", "index.html"));
  /* The price question only when both prices are set: a figure is never written here. */
  const faq = prices ? [...m.faq, { q: m.faqPrice.q, a: fill(m.faqPrice.a, prices) }] : m.faq;

  return (
    <>
      <JsonLd
        data={breadcrumbData(params.lang, dict, [
          { name: dict.nav.products, path: localeHref(params.lang, "/products") },
          { name: dict.nav.mizan, path: localeHref(params.lang, "/mizan") },
        ])}
      />
      <JsonLd data={mizanSoftwareData(params.lang, dict, settings)} />
      <MizanHero dict={dict} lang={params.lang} hasDemo={hasDemo} />
      <MizanImpact dict={dict} />
      <MizanAudience dict={dict} lang={params.lang} />
      <MizanFlow dict={dict} />
      <MizanStart dict={dict} />
      {hasDemo ? <MizanDemo dict={dict} lang={params.lang} /> : null}

      <MizanFeatures dict={dict} />
      <Why dict={dict} data={m.whyData} />
      <MizanPricing dict={dict} lang={params.lang} settings={settings} />

      {/*
        * The account and the download, after the price, the way Diwan's page
        * sends its owner on to the builder: what happens next on the left,
        * the download buttons on the right.
        */}
      <Section id="telecharger" className="scroll-mt-24 border-t border-border bg-surface/50">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <FadeIn className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{m.downloadEyebrow}</p>
            <h2 className="section-title mt-4">{m.downloadSectionHeading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{m.downloadBody}</p>
            <h3 className="mt-10 text-base font-semibold text-foreground">{m.stepsHeading}</h3>
            <ol className="mt-5 space-y-5">
              {m.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                    {index + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-muted-foreground">{step}</p>
                </li>
              ))}
            </ol>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              {m.askUs}
            </a>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
              {/*
                * Straight to the download (2026-11-30): the company's account
                * is made in Mizan itself, on first launch.
                */}
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">{m.downloadHeading}</h2>
              {anyFile ? (
                <>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {m.trialNote.replace("{days}", String(settings?.mizan_trial_days ?? 3))}
                  </p>
                  <div className="mt-6">
                    <MizanDownloadButtons files={files} copy={m} />
                  </div>
                </>
              ) : (
                <p className="mt-6 leading-relaxed text-muted-foreground">{m.soon}</p>
              )}
            </div>
          </FadeIn>
        </Container>
      </Section>
      <Faq eyebrow={m.faqEyebrow} heading={m.faqHeading} items={faq} />
      <MizanCta dict={dict} lang={params.lang} />
    </>
  );
}
