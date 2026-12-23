/** Contact details and profile links shared across the site. */
export const CONTACT_EMAIL = "suryapillutla007@gmail.com";

export const SOCIALS = {
  github: "https://github.com/IamSurya007",
  gitlab: "https://gitlab.com/IamSurya007",
  twitter: "https://x.com/IamSurya_007",
  instagram: "https://www.instagram.com/IamSurya_007/",
  linkedin: "https://www.linkedin.com/in/surya-pillutla-b751b024a/",
} as const;

export const OPEN_PALETTE_EVENT = "open-command-palette";

/** Public address of the site, used for canonical links, the sitemap, RSS and share previews. */
export const SITE_URL = "https://iamsurya007.vercel.app";

/** Formats a YYYY-MM-DD date the same way on the server and in the browser. */
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
