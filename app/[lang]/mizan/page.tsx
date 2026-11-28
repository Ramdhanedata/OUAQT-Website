import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { MizanMark } from "@/components/product-logo";
import { getPublicSettings } from "@/builder/db/settings";
import { organization } from "@/lib/data/contact";
import { mizanDownloads, mizanPrices } from "@/lib/data/products";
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
 * A company downloads Mizan, pays the activation and then the month (both
 * from settings, 0042). Until Mizan has its own payment flow, the activation
 * goes through WhatsApp: the button opens a chat with the message written.
 * An installer address that is still empty shows "coming soon" in place of
 * its button, never a link that leads nowhere.
 */
export default async function MizanPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const m = dict.mizanPage;
  const settings = await getPublicSettings();
  const prices = mizanPrices(settings, params.lang);
  const files = mizanDownloads(settings);
  const anyFile = Boolean(files.windows || files.mac);
  const whatsappBase = settings?.support_whatsapp ? `https://wa.me/${settings.support_whatsapp.replace(/\D/g, "")}` : organization.whatsappUrl;
  const whatsapp = `${whatsappBase}?text=${encodeURIComponent(m.whatsappMessage)}`;
  const dir = isRtl(params.lang) ? "rtl" : "ltr";

  return (
    <>
      <JsonLd
        data={breadcrumbData(params.lang, dict, [
          { name: dict.nav.products, path: localeHref(params.lang, "/products") },
          { name: dict.nav.mizan, path: localeHref(params.lang, "/mizan") },
        ])}
      />
      <Section className="pb-12 pt-32 sm:pb-16 sm:pt-40">
        <Container>
          <FadeIn>
            <div className="flex items-center gap-4">
              <MizanMark className="h-16 w-16" />
              <p className="eyebrow">{m.eyebrow}</p>
            </div>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{m.heading}</h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{m.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#telecharger" variant="primary">
                {m.download}
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0">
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

      <Section id="telecharger" className="scroll-mt-24 pt-0 sm:pt-0">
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
                        <bdi dir={dir}>{prices.activation}</bdi>
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted-foreground">{m.monthly}</dt>
                      <dd className="text-2xl font-semibold text-foreground">
                        <bdi dir={dir}>{prices.monthly}</bdi>
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-6 text-muted-foreground">{m.priceSoon}</p>
                )}
                {prices ? <p className="mt-6 text-sm text-muted-foreground">{m.priceNote}</p> : null}
              </div>
            </FadeIn>

            <FadeIn>
              <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">{m.downloadHeading}</h2>
                {anyFile ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {files.windows ? (
                      <a href={files.windows} className="inline-flex min-h-[44px] items-center rounded-full bg-foreground px-6 text-sm font-medium text-background hover:opacity-85">
                        {m.windows}
                      </a>
                    ) : null}
                    {files.mac ? (
                      <a href={files.mac} className="inline-flex min-h-[44px] items-center rounded-full border border-border px-6 text-sm font-medium text-foreground hover:border-foreground">
                        {m.mac}
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-6 leading-relaxed text-muted-foreground">{m.soon}</p>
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
                  {m.activate}
                </a>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
