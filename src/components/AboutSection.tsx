import { ArrowUpRight, Mail } from 'lucide-react';
import { CORE_STACK, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-anchor mx-auto max-w-6xl border-t border-[#DBD7CA] px-4 py-14 sm:px-6 lg:px-8"
    >
      <div data-penguin-avoid="about-heading" className="mb-8">
        <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
          03 / ABOUT &amp; SKILLS
        </p>
        <h2
          id="about-heading"
          className="mt-1.5 text-2xl font-semibold tracking-[-0.035em] text-[#0F172A] sm:text-3xl"
        >
          Background
        </h2>
      </div>

      <div
        data-penguin-target="card"
        className="grid grid-cols-1 gap-8 rounded-2xl border border-[#DBD7CA] bg-[#FAF8F2] p-6 sm:p-8 md:grid-cols-12 md:items-center"
      >
        {/* Education & Certification */}
        <div className="space-y-5 md:col-span-5">
          <div>
            <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
              EDUCATION
            </p>
            <p className="mt-2 text-lg font-semibold text-[#0F172A]">
              {PROFILE.education.school}
            </p>
            <p className="mt-0.5 text-sm text-[#475569]">
              {PROFILE.education.degree}
            </p>
            <p className="mt-1.5 font-mono-num text-xs text-[#475569]">
              {PROFILE.education.period} · {PROFILE.education.location}
            </p>
          </div>

          <div className="border-t border-[#DBD7CA] pt-4">
            <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
              CERTIFICATIONS
            </p>
            <ul className="mt-2 space-y-2">
              {PROFILE.certifications.map((cert) => (
                <li key={cert.name} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {cert.name}
                  </span>
                  {cert.status && (
                    <span className="font-mono-num text-xs text-[#2563EB]">
                      · {cert.status}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Concise 3-Sentence Bio & Direct Links */}
        <div className="space-y-5 md:col-span-7">
          <p className="text-sm leading-relaxed text-[#0F172A] sm:text-base sm:leading-relaxed">
            {PROFILE.bioSentences.join(' ')}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-[#FAF8F2] transition-colors hover:bg-[#2563EB]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.links.email}</span>
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DBD7CA] bg-[#EFECE2] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#FAF8F2]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DBD7CA] bg-[#EFECE2] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#FAF8F2]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full Technical Skills Directory */}
      <div
        data-penguin-target="card"
        className="mt-6 rounded-2xl border border-[#DBD7CA] bg-[#FAF8F2] p-6 sm:p-8"
      >
        <h3 className="font-mono-meta text-[11px] font-semibold text-[#475569]">
          TECHNICAL SKILLS
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORE_STACK.map((group) => (
            <div key={group.label}>
              <h4 className="text-sm font-semibold text-[#0F172A]">{group.label}</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E2DFD3] bg-[#EFECE2] px-2.5 py-1 font-mono-num text-xs font-medium text-[#0F172A]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
