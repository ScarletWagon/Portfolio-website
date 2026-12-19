import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  BLOCK_THEME_STYLES,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectSchematic } from './ProjectSchematic';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const flagshipProjects = PROJECTS.filter((project) => project.isFlagship);
  const extraProjectsCount = PROJECTS.length - flagshipProjects.length;
  const visibleProjects = showAll ? PROJECTS : flagshipProjects;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-anchor mx-auto max-w-6xl border-t border-[#DBD7CA] px-4 py-14 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div data-penguin-avoid="work-heading" className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
            01 / SELECTED WORK
          </p>
          <h2
            id="work-heading"
            className="mt-1.5 text-2xl font-semibold tracking-[-0.035em] text-[#0F172A] sm:text-3xl"
          >
            Projects
          </h2>
        </div>

        <p className="font-mono-num text-xs text-[#475569]">
          Showing {visibleProjects.length} of {PROJECTS.length}
        </p>
      </div>

      {/* Color-Blocked Project Cards Grid */}
      <div id="projects-grid" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => {
          const theme = BLOCK_THEME_STYLES[project.blockTheme];

          return (
            <article key={project.id} className="flex h-full flex-col">
              <button
                type="button"
                data-penguin-target="card"
                data-penguin-winner={project.award?.isWinner ? 'true' : undefined}
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title} case study`}
                className="outkast-card group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left"
              >
                {/* Color-Blocked Canvas */}
                <div
                  className="outkast-card-canvas relative flex aspect-[16/10] w-full flex-col justify-between p-4"
                  style={{ backgroundColor: theme.bg, color: theme.fg }}
                >
                  {project.award && (
                    <div className="flex items-start justify-start">
                      <span
                        className="inline-flex max-w-full items-center gap-2 rounded-full py-1 pl-1 pr-2.5 text-xs font-semibold shadow-xs"
                        style={{
                          backgroundColor: theme.pillBg,
                          color: theme.pillText,
                        }}
                      >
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
                        <span className="truncate">{project.award.label}</span>
                      </span>
                    </div>
                  )}

                  {/* Custom Minimalist SVG System Schematic */}
                  <div className={`my-auto w-full ${project.award ? 'h-[122px] pt-1' : 'h-[144px]'}`}>
                    <ProjectSchematic projectId={project.id} theme={project.blockTheme} />
                  </div>
                </div>

                {/* Editorial Card Footer */}
                <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[#DBD7CA] bg-[#FAF8F2] p-5">
                  <div>
                    <p className="font-mono-meta text-[11px] font-medium text-[#475569]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#0F172A] group-hover:text-[#2563EB]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E2DFD3] bg-[#EFECE2] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[#0F172A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#DBD7CA] pt-3 text-xs font-semibold text-[#0F172A]">
                      <span>Case study &amp; screenshots</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* View More / Show Less Button */}
      {extraProjectsCount > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="projects-grid"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#DBD7CA] bg-[#FAF8F2] px-5 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#EFECE2]"
          >
            <span>
              {showAll ? 'Show fewer projects' : `View more (${extraProjectsCount} more)`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
