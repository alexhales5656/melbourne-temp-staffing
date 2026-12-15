import Image from "next/image";
import {
  SITE_URL,
  SITE_NAME,
  LOCALE,
  TITLE,
  DESCRIPTION,
  DATE_PUBLISHED,
  DATE_MODIFIED,
  READ_MINUTES,
  AUTHOR_NAME,
  PARTNER,
  DISCLOSURE,
  HERO,
} from "../lib/site";
import { FAQ } from "../lib/faq";

const fmt = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const TOC = [
  ["ways", "The main ways to source temporary staff"],
  ["licence", "Victoria's labour hire licence rule"],
  ["obligations", "Legal obligations Melbourne employers must meet"],
  ["checklist", "How to check a staffing arrangement is lawful"],
  ["mistakes", "Common mistakes to avoid"],
  ["steps", "Practical steps for Melbourne employers"],
  ["faq", "Frequently asked questions"],
  ["sources", "Sources and further reading"],
];

const ldArticle = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  image: [HERO.src],
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  inLanguage: LOCALE,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/` },
  publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
  ...(AUTHOR_NAME ? { author: { "@type": "Person", name: AUTHOR_NAME } } : {}),
};

const ldFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const ldCrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: TITLE },
  ],
};

// Escape "<" so JSON can never close the script tag.
const ld = (obj) => ({ __html: JSON.stringify(obj).replace(/</g, "\\u003c") });

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(ldArticle)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(ldFaq)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(ldCrumbs)} />

      <main className="wrap">
        <article className="art">
          <header>
            <h1>{TITLE}</h1>
            <p className="by">
              {AUTHOR_NAME ? `By ${AUTHOR_NAME} · ` : ""}
              <time dateTime={DATE_PUBLISHED}>Published {fmt(DATE_PUBLISHED)}</time>
              {DATE_MODIFIED !== DATE_PUBLISHED && (
                <>
                  {" · "}
                  <time dateTime={DATE_MODIFIED}>Updated {fmt(DATE_MODIFIED)}</time>
                </>
              )}
              {` · ${READ_MINUTES} min read`}
            </p>
          </header>

          <figure className="hero">
            <Image
              src={HERO.src}
              alt={HERO.alt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 720px"
            />
          </figure>

          <p className="lede">
            Melbourne businesses often need temporary staff to manage seasonal peaks, cover
            leave, handle unexpected demand, or complete short-term projects. While hiring
            quickly can be essential, it still has to be done within Australian workplace
            laws. Getting this right protects the business, supports fair treatment of
            workers, and reduces the risk of penalties, disputes, or reputational damage.
          </p>

          <p>
            For many employers, the safest starting point is to understand the difference
            between engaging casual employees, fixed-term workers, independent contractors,
            and labour hire arrangements. Each option has its own legal obligations, and the
            right choice depends on the nature of the work, the level of control involved,
            and how long the role is needed. In practice, many businesses work with a{" "}
            <a href={PARTNER.url} target="_blank" rel={PARTNER.rel}>
              {PARTNER.anchor}
            </a>{" "}
            to access workers lawfully while keeping recruitment and compliance processes
            organised. In Victoria, that provider must hold a labour hire licence, which you
            can check for free (see below).
          </p>

          <p>
            The main point is simple: temporary staffing is legal and common, but it must be
            handled carefully. Employers need to understand employment status, pay
            obligations, workplace rights, record-keeping, and any industry-specific rules
            that apply in Victoria and under federal law.
          </p>

          <aside className="key" aria-label="Key points">
            <p className="kt">Key points</p>
            <ul>
              <li>
                Temporary staffing can be arranged legally through casual employment,
                fixed-term contracts, contractors, or labour hire.
              </li>
              <li>
                In Victoria, labour hire providers must be licensed and host businesses must
                only use licensed providers.
              </li>
              <li>
                Employers must comply with the Fair Work Act, modern awards, superannuation,
                tax, and workplace safety laws.
              </li>
              <li>
                Misclassifying workers can lead to underpayment, penalties, and backpay
                claims.
              </li>
              <li>
                Labour hire can be a practical option, but the host employer still has
                safety and workplace obligations.
              </li>
              <li>
                Clear contracts, accurate records, and proper onboarding help reduce legal
                risk.
              </li>
            </ul>
          </aside>

          <nav className="toc" aria-label="Table of contents">
            <p className="kt">In this guide</p>
            <ol>
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="ways">
            <h2>Understanding the main ways to source temporary staff</h2>
            <p>
              There is no single legal pathway for sourcing temporary workers in Melbourne.
              Businesses commonly use one of four arrangements, and each serves a different
              purpose.
            </p>

            <h3>Casual employees</h3>
            <p>
              Casual employment is one of the most common options for temporary staffing.
              Casual workers are usually engaged without a firm advance commitment to
              ongoing work. They are often paid a casual loading to compensate for the lack
              of leave entitlements. This arrangement can suit hospitality, retail,
              warehousing, and event work where hours vary from week to week.
            </p>
            <p>
              However, employers should not assume that labelling someone as casual
              automatically makes it lawful. Since 26 August 2024, the Fair Work Act has
              used a definition of casual employee that looks at the real working
              relationship, not just the contract wording. If the role is regular and
              ongoing, check whether the arrangement is genuinely casual, and be ready to
              handle requests to change to permanent employment.
            </p>

            <h3>Fixed-term employees</h3>
            <p>
              Fixed-term contracts are suitable where the business knows the role will end
              on a particular date or when a specific project is completed. These roles can
              be useful for maternity leave cover, short projects, or time-limited funding.
              The contract should clearly state the start date, end date, duties, pay, and
              any conditions of termination.
            </p>
            <p>
              Limits on the use of fixed-term contracts have applied under the Fair Work Act
              since 6 December 2023, with a number of exceptions. Employers should confirm
              whether any limits apply before relying on this option, including how
              renewals and consecutive contracts are counted.
            </p>

            <h3>Independent contractors</h3>
            <p>
              Contractors are engaged to provide services rather than perform work as
              employees. This can be appropriate for specialist or project-based work such
              as IT support, design, consulting, or maintenance services. But businesses
              must be careful not to treat a worker as a contractor when the reality is
              closer to employment.
            </p>
            <p>
              Misclassification can create issues with tax, superannuation, leave,
              insurance, and minimum pay obligations. The more control the business has over
              the person&rsquo;s hours, methods, and day-to-day tasks, the more likely the
              relationship may be employment rather than contracting.
            </p>

            <h3>Labour hire arrangements</h3>
            <p>
              Labour hire is common in Melbourne when businesses need staff quickly, need
              flexibility, or want workers sourced through an external provider. Under this
              arrangement, the labour hire provider employs or engages the worker and
              supplies them to the host business to perform work.
            </p>
            <p>
              This can simplify recruitment, payroll, and some administrative tasks, but it
              does not remove legal responsibility from the host. The host business must
              still provide a safe workplace, induction, supervision, and appropriate work
              conditions.
            </p>
          </section>

          <section id="licence">
            <h2>Victoria&rsquo;s labour hire licence rule</h2>
            <p>
              This is the step many Melbourne businesses miss. Under the Labour Hire
              Licensing Act 2018 (Vic), labour hire providers must be licensed, and host
              businesses must only use licensed providers. The Labour Hire Authority says
              hosts that engage an unlicensed provider can face penalties exceeding
              $650,000 for a corporation, and having <em>applied</em> for a licence is not
              enough.
            </p>
            <p>
              Before engaging any provider, including any company mentioned on this page:
            </p>
            <ul>
              <li>
                Search the{" "}
                <Ext href="https://register.labourhireauthority.vic.gov.au/">
                  Labour Hire Licence Register
                </Ext>{" "}
                by business name or ABN and open the licence details.
              </li>
              <li>
                Do not rely on paper documents alone, as they can be fake or out of date.
              </li>
              <li>
                Confirm the person approaching you is connected to the licensed provider.
              </li>
              <li>
                If your provider subcontracts to another labour hire provider, that
                provider must be licensed too.
              </li>
              <li>Keep a record of each check.</li>
            </ul>
          </section>

          <section id="obligations">
            <h2>Legal obligations Melbourne employers must meet</h2>
            <p>
              When hiring temporary staff, employers must comply with several overlapping
              legal requirements. These obligations apply whether the worker is casual,
              fixed-term, or supplied through labour hire.
            </p>

            <h3>Fair Work compliance</h3>
            <p>
              The Fair Work Act 2009 sets out core workplace rights and obligations.
              Employers must pay at least the correct minimum wage and any award
              entitlements, provide correct breaks, and meet rules around hours, rostering,
              and termination. If an award applies, it may specify penalties, allowances,
              overtime, and classification levels that must be followed.
            </p>
            <p>
              It is important to identify the correct modern award before the worker
              starts. For example, hospitality workers, retail employees, and warehouse
              staff may fall under different awards with different pay rates and
              conditions.
            </p>

            <h3>Superannuation and tax</h3>
            <p>
              Temporary staff are often entitled to superannuation contributions, even if
              they are casuals. Employers also need to withhold tax correctly and report
              payments through payroll systems. Contractors may still attract super
              obligations in some cases, depending on how the arrangement is structured.
            </p>
            <p>
              Since 1 July 2026, Payday Super applies: employers must pay super guarantee
              for each payday, and contributions must reach the employee&rsquo;s fund within
              7 business days (with longer timeframes for some cases, such as new
              employees). Getting payroll wrong can quickly become expensive, especially if
              underpayments are discovered later during an audit or complaint.
            </p>

            <h3>Occupational health and safety</h3>
            <p>
              In Victoria, safety duties are set mainly by the Occupational Health and
              Safety Act 2004 (Vic) and regulated by WorkSafe Victoria. Employers must
              provide a workplace that is safe, properly supervised, and suitable for
              temporary workers who may be unfamiliar with the site or tasks. This includes
              induction, equipment training, hazard reporting, and clear instructions.
            </p>
            <p>
              Labour hire does not shift all safety responsibility to the provider. Both the
              labour hire business and host employer can have duties, so communication
              between them is essential.
            </p>

            <h3>Anti-discrimination and equal opportunity</h3>
            <p>
              Temporary workers have the same basic protections as permanent employees when
              it comes to discrimination, harassment, and bullying. Employers must ensure
              recruitment, selection, supervision, and termination decisions are fair and
              lawful.
            </p>
          </section>

          <section id="checklist">
            <h2>How to check a staffing arrangement is lawful</h2>
            <p>
              Before engaging temporary staff, employers should take a structured approach.
              This helps reduce the risk of accidental breaches and creates a clear paper
              trail.
            </p>
            <ul>
              <li>
                <strong>Define the need:</strong> Decide whether the role is for short-term
                cover, seasonal demand, or project work.
              </li>
              <li>
                <strong>Choose the right engagement type:</strong> Compare casual
                employment, fixed-term contracts, contracting, and labour hire.
              </li>
              <li>
                <strong>Check the labour hire licence:</strong> If using a provider, confirm
                it is on the Victorian register.
              </li>
              <li>
                <strong>Confirm award coverage:</strong> Identify the correct award and pay
                classification.
              </li>
              <li>
                <strong>Prepare a written agreement:</strong> Set out pay, duties, hours,
                end date, and any relevant policies.
              </li>
              <li>
                <strong>Check right-to-work requirements:</strong> Make sure the worker is
                legally entitled to work in Australia.
              </li>
              <li>
                <strong>Set up onboarding:</strong> Provide induction, safety training, and
                supervision.
              </li>
              <li>
                <strong>Keep accurate records:</strong> Maintain timesheets, payslips,
                contracts, and rosters.
              </li>
            </ul>
          </section>

          <section id="mistakes">
            <h2>Common mistakes businesses should avoid</h2>
            <p>
              Many compliance problems arise not from deliberate misconduct, but from
              rushed hiring decisions. A few common mistakes can create significant risk.
            </p>

            <h3>Using an unlicensed labour hire provider</h3>
            <p>
              Assuming a provider is licensed because it looks professional is risky. Always
              check the register yourself.
            </p>

            <h3>Using the wrong worker classification</h3>
            <p>
              A business may call someone a contractor or casual worker when the law sees
              them as an employee. This can lead to unpaid leave, superannuation shortfalls,
              tax issues, and claims for underpayment.
            </p>

            <h3>Ignoring award obligations</h3>
            <p>
              Some employers rely on an hourly rate without checking whether penalty rates,
              loadings, overtime, or allowances apply. This is one of the most common
              sources of underpayment.
            </p>

            <h3>Failing to provide a safe induction</h3>
            <p>
              Temporary staff often begin work quickly, but that does not remove the need
              for proper onboarding. A short induction can prevent accidents and help
              workers understand site rules, emergency procedures, and reporting lines.
            </p>

            <h3>Assuming labour hire removes all responsibility</h3>
            <p>
              Even when a labour hire provider handles recruitment and payroll, the host
              business still needs to manage the workplace environment. Safety, supervision,
              and respectful treatment remain essential.
            </p>
          </section>

          <section id="steps">
            <h2>Practical steps for Melbourne employers</h2>
            <p>
              Businesses that hire temporary staff regularly can reduce risk by building
              compliance into their staffing process. This does not need to be complicated.
              A few practical systems can make a major difference.
            </p>
            <p>
              First, keep template agreements for different types of temporary engagement.
              Second, maintain a current list of applicable awards and wage rates. Third,
              train managers to avoid informal promises about ongoing work, hours, or pay.
              Fourth, review labour hire and contractor arrangements regularly to ensure
              they still match the reality of the work.
            </p>
            <p>
              It is also sensible to keep communication in writing wherever possible.
              Emails, rosters, and signed agreements can all help show what was agreed if a
              dispute later arises. If a role changes from short-term to ongoing, review the
              arrangement rather than letting it continue informally.
            </p>

            <h3>Why legal sourcing matters</h3>
            <p>
              Sourcing temporary staff legally is not only about avoiding fines. It also
              supports better business outcomes. Workers are more likely to perform well
              when they understand their role, are paid correctly, and feel safe at work.
              Employers benefit from clearer expectations, fewer disputes, and more reliable
              staffing.
            </p>
            <p>
              In Melbourne&rsquo;s competitive labour market, businesses that handle
              temporary hiring properly are better placed to respond to demand without
              creating avoidable legal problems. Whether the arrangement involves casuals,
              fixed-term staff, contractors, or labour hire, the key is to match the hiring
              method to the actual work and comply with the relevant laws from the start.
            </p>
          </section>

          <section id="conclusion">
            <h2>Conclusion</h2>
            <p>
              Temporary staffing is a normal part of doing business in Melbourne, but it
              needs to be managed with care. The legal pathway depends on the type of work,
              how long it will last, and the level of control the employer will have. By
              choosing the right engagement type, checking labour hire licences, confirming
              award coverage, meeting pay and safety obligations, and keeping thorough
              records, companies can source temporary staff lawfully and confidently.
            </p>
            <p>
              When in doubt, employers should pause and review the arrangement before work
              begins. A little extra care at the start can prevent much larger problems
              later.
            </p>
          </section>

          <section id="faq">
            <h2>Frequently asked questions</h2>
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <section id="sources">
            <h2>Sources and further reading</h2>
            <ul>
              <li>
                <Ext href="https://www.labourhireauthority.vic.gov.au/host">
                  Labour Hire Authority (Vic): host obligations
                </Ext>{" "}
                and the{" "}
                <Ext href="https://register.labourhireauthority.vic.gov.au/">
                  Register of Licensed Labour Hire Providers
                </Ext>
              </li>
              <li>
                <Ext href="https://www.fairwork.gov.au/about-us/workplace-laws/legislation-changes/closing-loopholes/casual-employment-changes">
                  Fair Work Ombudsman: casual employment changes
                </Ext>
              </li>
              <li>
                <Ext href="https://www.fairwork.gov.au/about-us/workplace-laws/legislation-changes/closing-loopholes/independent-contractor-changes">
                  Fair Work Ombudsman: independent contractor changes
                </Ext>
              </li>
              <li>
                <Ext href="https://www.ato.gov.au/businesses-and-organisations/super-for-employers/about-payday-super">
                  ATO: how Payday Super works
                </Ext>
              </li>
              <li>
                <Ext href="https://www.worksafe.vic.gov.au/">WorkSafe Victoria</Ext>
              </li>
            </ul>
          </section>

          <footer className="ft">
            <p>{DISCLOSURE}</p>
            <p>
              Laws and penalties change. Confirm current requirements with the relevant
              authority or a qualified adviser before acting.
            </p>
          </footer>
        </article>
      </main>
    </>
  );
}
