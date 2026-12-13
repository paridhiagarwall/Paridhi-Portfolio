import { projects, type ProjectEntry } from '@/content/projects';

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-ivory/10 bg-graphite/60 p-6">
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">{project.category}</span>
      <h3 className="mt-2 font-grotesk text-xl font-semibold text-ivory">{project.name}</h3>
      <p className="mt-3 text-sm text-muted">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span key={s} className="rounded-full border border-ivory/15 px-2 py-0.5 font-mono text-[10px] text-chrome">
            {s}
          </span>
        ))}
      </div>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener"
          data-cursor="External Link"
          className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-champagne"
        >
          {project.linkLabel}
        </a>
      )}
    </div>
  );
}

export default function SpatialProjectGallery() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
