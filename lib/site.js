// ---------------------------------------------------------------------------
// Central site settings. Edit this file, not the page code.
// ---------------------------------------------------------------------------

// Final public URL. Priority:
//   1) NEXT_PUBLIC_SITE_URL  (set this in Vercel once you attach a custom domain)
//   2) Vercel's production URL (auto-provided on Vercel)
//   3) localhost for local dev
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Melbourne Temporary Staffing Guide";
export const LOCALE = "en-AU";

export const TITLE = "How Melbourne Companies Source Temporary Staff Legally";
export const DESCRIPTION =
  "A practical guide for Melbourne employers: casual, fixed-term, contractor and labour hire options, Victoria's labour hire licence check, Fair Work, super and safety duties.";

// Dates (ISO). Update DATE_MODIFIED whenever you change the content.
export const DATE_PUBLISHED = "2026-12-15";
export const DATE_MODIFIED = "2026-12-15";
export const READ_MINUTES = 10;

// Optional: put a real author name here to add it to the byline and schema.
// Leave empty to omit (do not invent one).
export const AUTHOR_NAME = "";

// Commercial link --------------------------------------------------------
export const PARTNER = {
  name: "Labour Revolution",
  url: "https://www.labourrevolution.com.au/melbourne-labour-hire/",
  anchor: "Melbourne labour hire company",
  // "sponsored noopener" is the safe default if the link is paid, affiliate
  // or part of a partnership. If you own/operate Labour Revolution yourself,
  // you may change this to "noopener".
  rel: "sponsored noopener",
};

// Shown in the footer. Extend it to state any real relationship you have
// with the linked company (owner, partner, paid placement, etc.).
export const DISCLOSURE =
  "Disclosure: this page features a link to Labour Revolution, a labour hire provider. This is general information only, not legal advice. Always check any provider on the Labour Hire Authority register yourself.";

// Hero image (hosted on the partner's site). Dimensions are only used for the
// 16:9 frame; the image is cropped with object-fit: cover.
export const HERO = {
  src: "https://www.labourrevolution.com.au/wp-content/uploads/2015/10/slide-3-1.jpg",
  alt: "Labour hire workers on a Melbourne work site",
};
