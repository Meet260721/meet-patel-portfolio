import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { formatMonth, formatRange, formatYear } from "@/lib/dates";
import { siteUrl } from "@/lib/site";
import { ArrowLeftIcon } from "@/components/Icons";
import { PrintButton } from "@/components/PrintButton";

/**
 * /resume: a one-document résumé generated from profile.ts, so it never goes
 * out of date. Styled as a white "paper" sheet in both themes (fixed light
 * colours, not theme tokens) and laid out for US Letter / A4 printing.
 * Visitors use "Print / Save as PDF" to download it.
 */

const title = `Résumé — ${profile.name}`;
const description = `Résumé of ${profile.name}, ${profile.title}. ${profile.summary[0]}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/resume` },
  openGraph: { title, description, url: `${siteUrl}/resume` },
};

/** "https://www.linkedin.com/in/x/" → "linkedin.com/in/x" (printed links must be readable). */
const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 print:mt-4" aria-label={title}>
      <h2 className="break-after-avoid border-b border-slate-300 pb-1 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-cyan-800">
        {title}
      </h2>
      <div className="mt-3 print:mt-2">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const { name, title: role, location, email, links, summary, experience, projects, skills, education, certifications } =
    profile;
  const site = new URL(siteUrl);
  const contact: { label: string; href?: string }[] = [
    { label: location },
    { label: email, href: `mailto:${email}` },
    ...(links.linkedin ? [{ label: display(links.linkedin), href: links.linkedin }] : []),
    ...(links.github ? [{ label: display(links.github), href: links.github }] : []),
    // The portfolio itself, once it has a public address.
    ...(site.hostname !== "localhost" ? [{ label: display(site.href), href: site.href }] : []),
  ];

  return (
    <div className="resume-page flex-1 bg-surface px-4 py-6 sm:px-6 sm:py-10 print:bg-white print:p-0">
      {/* toolbar (screen only) */}
      <nav
        aria-label="Résumé actions"
        className="mx-auto mb-6 flex max-w-[8.5in] flex-wrap items-center justify-between gap-3 print:hidden"
      >
        <Link href="/" className="btn btn-ghost h-10 px-4 text-sm">
          <ArrowLeftIcon width={16} height={16} />
          Back to portfolio
        </Link>
        <PrintButton />
      </nav>

      <main
        id="main"
        className="mx-auto max-w-[8.5in] rounded-lg bg-white px-6 py-8 text-[13.5px] leading-snug text-slate-700 shadow-xl ring-1 ring-slate-900/5 sm:px-[0.6in] sm:py-[0.55in] print:max-w-none print:rounded-none print:p-0 print:text-[10pt] print:shadow-none print:ring-0"
      >
        <header>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950">{name}</h1>
          <p className="mt-1 text-base font-medium text-cyan-800">{role}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-slate-600 print:text-[9pt]">
            {contact.map((c) => (
              <li key={c.label}>
                {c.href ? (
                  <a href={c.href} className="underline-offset-2 hover:text-cyan-800 hover:underline">
                    {c.label}
                  </a>
                ) : (
                  c.label
                )}
              </li>
            ))}
          </ul>
        </header>

        <ResumeSection title="Summary">
          <p>{summary.join(" ")}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          <div className="space-y-5 print:space-y-3">
            {experience.map((job) => (
              <article key={`${job.company}-${job.start}`}>
                <div className="flex break-after-avoid flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-slate-950">
                    {job.role} · {job.company}
                  </h3>
                  <p className="whitespace-nowrap text-[12.5px] text-slate-600 print:text-[9pt]">
                    {formatRange(job.start, job.end)}
                  </p>
                </div>
                {job.location && <p className="text-[12.5px] text-slate-600 print:text-[9pt]">{job.location}</p>}
                <ul className="mt-2 list-disc space-y-1 pl-5 print:mt-1 print:space-y-0.5 marker:text-slate-400">
                  {job.bullets.map((b) => (
                    <li key={b} className="break-inside-avoid">
                      {b}
                    </li>
                  ))}
                </ul>
                {job.tech && job.tech.length > 0 && (
                  <p className="mt-1.5 text-[12.5px] text-slate-600 print:text-[9pt]">
                    <span className="font-medium text-slate-800">Tech:</span> {job.tech.join(", ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </ResumeSection>

        {projects.length > 0 && (
          <ResumeSection title="Projects">
            <div className="space-y-3">
              {projects.map((p) => (
                <article key={p.title}>
                  <h3 className="break-after-avoid font-semibold text-slate-950">
                    {p.title}
                    {(p.url ?? p.repo) && (
                      <a
                        href={p.url ?? p.repo}
                        className="ml-2 text-[12.5px] font-normal text-cyan-800 hover:underline print:text-[9pt]"
                      >
                        {display((p.url ?? p.repo)!)}
                      </a>
                    )}
                  </h3>
                  <p className="mt-0.5">{p.description}</p>
                  {p.highlights && p.highlights.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-slate-400">
                      {p.highlights.map((h) => (
                        <li key={h} className="break-inside-avoid">
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-1 text-[12.5px] text-slate-600 print:text-[9pt]">
                    <span className="font-medium text-slate-800">Tech:</span> {p.tech.join(", ")}
                  </p>
                </article>
              ))}
            </div>
          </ResumeSection>
        )}

        <ResumeSection title="Skills">
          <dl className="space-y-1">
            {skills.map((g) => (
              <div key={g.category} className="flex flex-col sm:flex-row sm:gap-2 print:flex-row print:gap-2">
                <dt className="shrink-0 font-semibold text-slate-950 sm:w-32 print:w-32">{g.category}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="space-y-2.5">
            {education.map((e) => (
              <div key={e.school} className="flex break-inside-avoid flex-wrap items-baseline justify-between gap-x-4">
                <div>
                  <h3 className="font-semibold text-slate-950">
                    {e.degree}, {e.field}
                  </h3>
                  <p>{e.school}</p>
                </div>
                <p className="whitespace-nowrap text-[12.5px] text-slate-600 print:text-[9pt]">
                  {formatYear(e.start)} – {formatYear(e.end)}
                </p>
              </div>
            ))}
          </div>
        </ResumeSection>

        {certifications.length > 0 && (
          <ResumeSection title="Certifications">
            <ul className="space-y-1">
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap justify-between gap-x-4">
                  <span>
                    <span className="font-semibold text-slate-950">{c.name}</span> · {c.issuer}
                  </span>
                  {c.date && <span className="text-slate-600">{formatMonth(c.date)}</span>}
                </li>
              ))}
            </ul>
          </ResumeSection>
        )}
      </main>
    </div>
  );
}
