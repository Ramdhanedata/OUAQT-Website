import { pageMetadata } from "@/lib/seo/page-metadata";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/contact/contact-form";
import { organization } from "@/lib/data/contact";
import {
  FacebookIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { getDictionary } from "@/lib/i18n";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { Mail, MapPin } from "lucide-react";
import { alternatesFor } from "@/lib/i18n/metadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  return pageMetadata(params.lang, dict, {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    alternates: alternatesFor(params.lang, "/contact"),
  });
}

export default async function ContactPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);

  return (
    <Section className="page-top">
      <JsonLd data={breadcrumbData(params.lang, dict, [{ name: dict.nav.contact, path: localeHref(params.lang, "/contact") }])} />
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <FadeIn className="lg:col-span-2">
            <p className="eyebrow">
              {dict.contact.eyebrow}
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {dict.contact.heading}
            </h1>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {dict.contact.body}
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={organization.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" />
                <span dir="ltr">{organization.phoneDisplay}</span>
                <span className="text-xs text-muted-foreground">
                  {dict.contact.whatsapp}
                </span>
              </a>

              <a
                href={`mailto:${organization.email}`}
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span dir="ltr">{organization.email}</span>
              </a>

              <a
                href={organization.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0 text-accent" />
                {dict.common.linkedin}
              </a>

              <a
                href={organization.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent"
              >
                <FacebookIcon className="h-4 w-4 shrink-0 text-accent" />
                {dict.common.facebook}
              </a>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                {dict.common.headquarters}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-3">
            <ContactForm dict={{ common: dict.common, contact: dict.contact }} lang={params.lang} serverMailer={Boolean(process.env.RESEND_API_KEY)} />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
