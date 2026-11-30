import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { MizanDownloadButtons } from "@/components/mizan/downloads";
import { Faq } from "@/components/home/faq";
import { Why } from "@/components/home/why";
import { MizanCta, MizanDemo, MizanHero, MizanImpact, MizanStart } from "@/components/mizan/mizan-sections";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fill } from "@/lib/utils";
import { getPublicSettings } from "@/builder/db/settings";
import { organization } from "@/lib/data/contact";
import { mizanDownloads, mizanLengths, mizanPrices } from "@/lib/data/products";
import { formatPrice } from "@/lib/data/pricing";
import { toMajor } from "@/app-ui/money";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { getDictionary } from "@/lib/i18n";
import { isRtl, localeHref, type Locale } from "@/lib/i18n/config";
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
  const lengths = mizanLengths(settings);
  const lengthLabels = dict.pricingPage.builderTrack.lengths;
  const files = mizanDownloads(settings);
  const anyFile = Boolean(files.windows || files.macApple || files.macIntel);
  const whatsappBase = settings?.support_whatsapp ? `https://wa.me/${settings.support_whatsapp.replace(/\D/g, "")}` : organization.whatsappUrl;
  const whatsapp = `${whatsappBase}?text=${encodeURIComponent(m.whatsappMessage)}`;
  const dir = isRtl(params.lang) ? "rtl" : "ltr";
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
      <MizanHero dict={dict} lang={params.lang} hasDemo={hasDemo} />
      <MizanImpact dict={dict} />
      <MizanStart dict={dict} />
      {hasDemo ? <MizanDemo dict={dict} lang={params.lang} /> : null}

      <Section className="border-t border-border">
        <Container>
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{m.featuresHeading}</h2>
          </FadeIn>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {m.features.map((feature) => (
              <FadeIn key={feature.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{feature.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{feature.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <h2 className="mt-16 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{m.modesHeading}</h2>
          </FadeIn>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {m.modes.map((mode) => (
              <FadeIn key={mode.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{mode.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{mode.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Why dict={dict} />

      <Section id="telecharger" className="scroll-mt-24 border-t border-border">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <FadeIn>
              <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">{m.priceHeading}</h2>
                {prices ? (
                  <dl className="mt-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                      <dt className="text-muted-foreground">{m.activation}</dt>
                      <dd className="text-2xl font-semibold text-foreground">
                        <bdi dir={dir}>{prices.trial}</bdi>
                      </dd>
                    </div>
                    {lengths.map((one, index) => (
                      <div
                        key={one.plan}
                        className={`flex items-baseline justify-between gap-4${index < lengths.length - 1 ? " border-b border-border pb-4" : ""}`}
                      >
                        <dt className="text-muted-foreground">{lengthLabels[one.plan].label}</dt>
                        <dd className={`${one.plan === "monthly" ? "text-2xl" : "text-xl"} font-semibold text-foreground`}>
                          <bdi dir={dir}>{formatPrice(toMajor(one.amount), params.lang)}</bdi>
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-6 text-muted-foreground">{m.priceSoon}</p>
                )}
                {prices ? <p className="mt-6 text-sm text-muted-foreground">{m.priceNote}</p> : null}
              </div>
            </FadeIn>

            <FadeIn>
              <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                {/*
                  * Straight to the download (2026-11-30): the company's account
                  * is made in Mizan itself, on first launch.
                  */}
                {anyFile ? (
                  <>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">{m.downloadHeading}</h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {m.trialNote.replace("{days}", String(settings?.mizan_trial_days ?? 3))}
                    </p>
                    <div className="mt-6">
                      <MizanDownloadButtons files={files} copy={m} />
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">{m.downloadHeading}</h2>
                    <p className="mt-6 leading-relaxed text-muted-foreground">{m.soon}</p>
                  </>
                )}
                <h3 className="mt-8 text-base font-semibold text-foreground">{m.stepsHeading}</h3>
                <ol className="mt-3 list-decimal space-y-2 ps-5 leading-relaxed text-muted-foreground">
                  {m.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-border px-6 text-sm font-medium text-foreground hover:border-foreground"
                >
                  {m.askUs}
                </a>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
      <Faq eyebrow={m.faqEyebrow} heading={m.faqHeading} items={faq} />
      <MizanCta dict={dict} lang={params.lang} />
    </>
  );
}
