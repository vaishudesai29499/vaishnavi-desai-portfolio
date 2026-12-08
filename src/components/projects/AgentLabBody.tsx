import LabHeroImage from './LabHeroImage'
import type { Project } from '../../data/projects'

/** Card body for a combined project: hero image, two sub-project blocks, shared skills, classification footer. */
export default function AgentLabBody({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-6">
        <LabHeroImage className="md:order-2" />
        <p className="text-sm font-light leading-relaxed text-ice/85 sm:text-base md:order-1">{project.overview[0]}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {project.subProjects?.map((sp) => (
          <section key={sp.name} className="rounded-3xl border border-ice/25 bg-white/[0.03] p-5 sm:p-6">
            <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-2">
              <h4 className="text-lg font-medium uppercase leading-tight sm:text-xl">{sp.name}</h4>
              {sp.url && (
                <a
                  href={sp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-ice/40 px-4 text-xs uppercase tracking-widest text-ice transition-colors hover:bg-ice/10"
                >
                  {sp.linkLabel ?? 'View'}
                </a>
              )}
            </div>
            <ul className="mt-3 space-y-2 text-sm font-light text-ice/80 sm:text-base">
              {sp.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#BE4C00]">▸</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ice/60">Shared skills &amp; technologies</p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-ice/30 px-3 py-1 font-mono text-xs text-ice/90">{s}</li>
          ))}
        </ul>
      </div>

      {(project.badge || project.note) && (
        <footer className="flex flex-col gap-3 border-t border-ice/20 pt-5 sm:flex-row sm:items-center sm:gap-5">
          {project.badge && (
            <span className="inline-flex w-fit flex-none rounded-full border border-[#BE4C00]/70 bg-[#BE4C00]/15 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-ice">
              {project.badge}
            </span>
          )}
          {project.note && <p className="text-xs font-light leading-relaxed text-ice/65 sm:text-sm">{project.note}</p>}
        </footer>
      )}
    </div>
  )
}
