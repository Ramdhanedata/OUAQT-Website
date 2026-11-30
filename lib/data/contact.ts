/*
 * OUAQT's public contact details. Used by the contact page and the footer.
 * Edit here and both update.
 */
export const organization = {
  email: "contact@ouaqt.com",

  /*
   * Where the contact forms' FormSubmit fallback delivers (lib/formsubmit.ts).
   * FormSubmit is activated per address, and this is the one it was
   * activated on: point it at contact@ouaqt.com only after sending one test
   * form there and confirming FormSubmit's activation email.
   */
  formInbox: "ouaqt.mrt@gmail.com",

  // Displayed as written; `whatsappUrl` strips the spaces and the plus so
  // wa.me accepts it (country code 222 + the local number).
  phoneDisplay: "+222 26 40 65 68",
  whatsappUrl: "https://wa.me/22226406568",

  linkedin: "https://www.linkedin.com/company/ouaqt/",

  facebook: "https://www.facebook.com/ouaqt/",

  // Headquarters. Shown on the site; deliberately left out of search structured data.
  location: "Nouakchott, Mauritania",
};

/* Labels come from dict.common, so each language names the network its own way. */
export type SocialLink = { href: string; key: "linkedin" | "facebook" | "whatsapp" };

export const socialLinks: SocialLink[] = [
  { href: organization.linkedin, key: "linkedin" },
  { href: organization.facebook, key: "facebook" },
  { href: organization.whatsappUrl, key: "whatsapp" },
];
