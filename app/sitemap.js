import { SITE_URL, DATE_MODIFIED } from "../lib/site";

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: DATE_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
