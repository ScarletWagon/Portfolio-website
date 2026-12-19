import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8"
    >
      {/* Top Swiss metadata bar */}
      <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#DBD7CA] pb-4 font-mono-meta text-[11px] font-medium text-[#475569]">
        {PROFILE.metadataBar.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-3">
            {idx > 0 && (
              <span className="text-[#CBD5E1]" aria-hidden="true">
                /
              </span>
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>

      {/* Hero split: Name, subtitle, and status chips left; large circular portrait right */}
      <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
        <div className="max-w-3xl flex-1">
          <div data-penguin-avoid="hero-text">
            <h1 className="text-[clamp(2.35rem,5.2vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0F172A]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-[clamp(1.25rem,2.6vw,1.95rem)] font-medium leading-[1.25] tracking-[-0.03em] text-[#475569]">
              {PROFILE.headlineRole}
            </p>
          </div>

          {/* 3 factual status chips */}
          <ul
            aria-label="Current affiliations and honors"
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            {PROFILE.statusChips.map((chip, index) => {
              const dotColors = ['bg-[#2563EB]', 'bg-[#FF4D2D]', 'bg-[#0F172A]'];
              const isWinnerChip = chip.toLowerCase().includes('winner');
              return (
                <li
                  key={chip}
                  data-penguin-target="chip"
                  data-penguin-winner={isWinnerChip ? 'true' : undefined}
                  className="inline-flex cursor-default items-center gap-2 rounded-full border border-[#DBD7CA] bg-[#FAF8F2] px-3.5 py-1.5 font-mono-num text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${dotColors[index % dotColors.length]}`}
                    aria-hidden="true"
                  />
                  <span>{chip}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="shrink-0 md:pl-4">
          <img
            data-penguin-target="portrait"
            src={PROFILE.portrait}
            alt="Gurpreet Singh"
            width={208}
            height={208}
            className="h-32 w-32 rounded-full border border-[#DBD7CA] object-cover object-top sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-52 lg:w-52"
          />
        </div>
      </div>
    </section>
  );
}
