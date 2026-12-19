import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) {
      setExpandedImage(null);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to the close button once mounted
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (expandedImage) {
          setExpandedImage(null);
        } else {
          onClose();
        }
        return;
      }

      if (event.key === 'Tab' && !expandedImage && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, expandedImage, onClose]);

  if (!project) return null;

  return (
    <>
      <div
        className="modal-scroll-lock fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-3 backdrop-blur-xs sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="modal-scroll-lock relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DBD7CA] bg-[#FAF8F2]"
        >
          {/* Sticky Header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#DBD7CA] bg-[#FAF8F2] px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-2 font-mono-meta text-[11px] font-medium text-[#475569]">
              <span>{project.index}</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F4F4F5] text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="modal-scroll-lock overflow-y-auto p-5 sm:p-6">
            {/* Hero Split */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div
                className="overflow-hidden rounded-xl border border-[#E4E4E7] md:col-span-6"
                style={{ backgroundColor: project.heroBg }}
              >
                <img
                  src={project.heroImage}
                  alt={`${project.title} preview`}
                  className={`aspect-[16/10] w-full ${
                    project.heroFit === 'cover' ? 'object-cover' : 'object-contain p-3 sm:p-4'
                  }`}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 md:col-span-6">
                <div>
                  {project.award && (
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DBD7CA] bg-[#EFECE2] py-1 pl-1 pr-2.5 text-xs font-semibold text-[#0F172A]">
                      <span
                        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ${
                          project.award.wideLogo ? 'h-5 px-1.5' : 'h-5 w-5'
                        }`}
                      >
                        <img
                          src={project.award.logo}
                          alt=""
                          className={
                            project.award.wideLogo
                              ? 'h-3.5 w-auto object-contain'
                              : 'h-full w-full object-cover'
                          }
                        />
                      </span>
                      <span>
                        {project.award.label} · {project.award.event}
                      </span>
                    </div>
                  )}

                  <h2
                    id="modal-project-title"
                    className="text-2xl font-semibold tracking-[-0.035em] text-[#0F172A] sm:text-3xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {project.summary}
                  </p>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.links.demoUrl && (
                    <a
                      href={project.links.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                    >
                      <span>{project.links.demoLabel ?? 'Live Demo'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.links.sourceUrl && (
                    <a
                      href={project.links.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
                    >
                      <span>{project.links.sourceLabel ?? 'GitHub'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {!project.links.sourceUrl && project.links.internalNote && (
                    <span className="inline-flex min-h-[40px] items-center rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-4 py-2 font-mono-num text-xs text-[#475569]">
                      {project.links.internalNote}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 3-Bullet Engineering Breakdown */}
            <div className="mt-7 rounded-xl border border-[#DBD7CA] bg-[#EFECE2]/70 p-5">
              <h3 className="font-mono-meta text-[11px] font-semibold text-[#475569]">
                SYSTEM BRIEF
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#0F172A]">
                <li className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <span className="min-w-[104px] shrink-0 font-semibold text-[#0F172A]">
                    Context:
                  </span>
                  <span className="text-[#475569]">{project.caseStudy.context}</span>
                </li>
                <li className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <span className="min-w-[104px] shrink-0 font-semibold text-[#0F172A]">
                    Architecture:
                  </span>
                  <span className="text-[#475569]">{project.caseStudy.architecture}</span>
                </li>
                <li className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <span className="min-w-[104px] shrink-0 font-semibold text-[#0F172A]">
                    Key Result:
                  </span>
                  <span className="text-[#475569]">{project.caseStudy.keyResult}</span>
                </li>
              </ul>
            </div>

            {/* Screenshots Gallery */}
            {project.screenshots.length > 0 && (
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-mono-meta text-[11px] font-semibold text-[#475569]">
                    SCREENSHOTS ({project.screenshots.length})
                  </h3>
                  <span className="text-xs text-[#475569]">Select to enlarge</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.screenshots.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setExpandedImage(src)}
                      aria-label={`Enlarge ${project.title} screenshot ${idx + 1}`}
                      className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] text-left transition-colors hover:border-[#0F172A]"
                    >
                      <img
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        loading="lazy"
                        className="aspect-[16/10] w-full bg-[#EFECE2] object-contain p-1"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#0F172A] opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Groups */}
            <div className="mt-7 border-t border-[#DBD7CA] pt-5">
              <h3 className="font-mono-meta text-[11px] font-semibold text-[#475569]">
                TECHNOLOGY STACK
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {Object.entries(project.stackGroups).map(([group, items]) => (
                  <div key={group}>
                    <h4 className="text-xs font-semibold text-[#0F172A]">{group}</h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#E2DFD3] bg-[#EFECE2] px-2.5 py-0.5 font-mono-num text-[11px] text-[#0F172A]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {expandedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded screenshot preview"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/90 p-4"
          onClick={() => setExpandedImage(null)}
        >
          <button
            type="button"
            onClick={() => setExpandedImage(null)}
            aria-label="Close expanded screenshot"
            className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#0F172A] transition-colors hover:bg-[#F4F4F5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={expandedImage}
            alt={`${project.title} enlarged view`}
            className="max-h-[88vh] max-w-[92vw] rounded-xl border border-white/20 bg-white object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
