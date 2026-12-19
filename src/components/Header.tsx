import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
] as const;

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2.5 rounded-full pr-1 text-sm font-semibold tracking-tight text-[#0F172A] transition-colors hover:text-[#2563EB] sm:pr-2"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F172A] font-mono-num text-xs font-semibold text-white"
            aria-hidden="true"
          >
            GS
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                  isActive
                    ? 'bg-[#0F172A] text-white'
                    : 'text-[#475569] hover:bg-[#F4F4F5] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href={PROFILE.links.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-white sm:ml-1 sm:px-3.5 sm:text-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
