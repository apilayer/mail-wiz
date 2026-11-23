import { BASE_PATH } from "./basePath";

/**
 * Canonical facts about this page: the address crawlers and share links use.
 * Origin from NEXT_PUBLIC_SITE_ORIGIN, path from NEXT_PUBLIC_BASE_PATH. Locally the base path is empty, so the
 * path falls back to the production one and the canonical still points at the live page.
 */
const DEFAULT_ORIGIN = "https://apilayer.com";
const DEFAULT_PATH = "/devtools/verify-email";

export const SITE = {
  name: "MailWiz",
  origin: (process.env.NEXT_PUBLIC_SITE_ORIGIN || DEFAULT_ORIGIN).replace(/\/$/, ""),
  publicPath: BASE_PATH || DEFAULT_PATH,
  tagline: "Is this email address real?",
  description:
    "Check whether an email address can actually receive mail. Syntax, MX records, a live SMTP check, catch-all, role and disposable detection and a deliverability score, for one address or a whole CSV. Free, no sign-up, powered by the Mailboxlayer API.",
  locale: "en_US",
} as const;

export const SITE_URL = `${SITE.origin}${SITE.publicPath}`;
