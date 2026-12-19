import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_LEDGER, PROFILE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-anchor mx-auto max-w-6xl border-t border-[#DBD7CA] px-4 py-14 sm:px-6 lg:px-8"
    >
      <div data-penguin-avoid="exp-heading" className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
            02 / EXPERIENCE &amp; RESEARCH
          </p>
          <h2
            id="experience-heading"
            className="mt-1.5 text-2xl font-semibold tracking-[-0.035em] text-[#0F172A] sm:text-3xl"
          >
            Experience Ledger
          </h2>
        </div>

        <a
          href={PROFILE.links.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-full border border-[#DBD7CA] bg-[#FAF8F2] px-4 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#EFECE2]"
        >
          <span>Full Resume (PDF)</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* 4-Row Chronological Ledger */}
      <div
        data-penguin-target="card"
        className="divide-y divide-[#DBD7CA] overflow-hidden rounded-2xl border border-[#DBD7CA] bg-[#FAF8F2]"
      >
        {EXPERIENCE_LEDGER.map((entry) => (
          <article
            key={entry.id}
            className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-12 md:gap-6"
          >
            {/* Period & Location */}
            <div className="md:col-span-3">
              <p className="font-mono-num text-xs font-semibold text-[#0F172A]">
                {entry.period}
              </p>
              <p className="mt-1 font-mono-meta text-[11px] text-[#475569]">
                {entry.location}
              </p>
            </div>

            {/* Organization, Role, 1-sentence Scope */}
            <div className="md:col-span-6">
              <h3 className="text-base font-semibold text-[#0F172A]">
                {entry.organization}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#2563EB]">
                {entry.role}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {entry.scope}
              </p>
            </div>

            {/* Stack Pills */}
            <div className="flex flex-wrap content-start gap-1.5 md:col-span-3 md:justify-end">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E2DFD3] bg-[#EFECE2] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[#0F172A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
