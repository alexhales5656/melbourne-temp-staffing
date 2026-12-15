import { SITE_URL, SITE_NAME, TITLE, DESCRIPTION } from "../../lib/site";

// Served at /llms.txt (site root) and generated from the same config as everything else.
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE_NAME}

> ${DESCRIPTION}

## Page

- [${TITLE}](${SITE_URL}/): Covers casual, fixed-term, contractor and labour hire options in Melbourne, Victoria's labour hire licence requirement, Fair Work, superannuation and safety obligations, common mistakes and FAQs.
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
