import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject, caseStudyQuestions } from '@/content/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} | Paridhi Agarwal`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-24 md:px-10">
      <Link href="/#work" className="font-mono text-xs uppercase tracking-wider text-muted hover:text-champagne">
        &larr; Back to work
      </Link>

      <p className="mt-10 font-mono text-xs uppercase tracking-[0.25em] text-champagne">{project.category}</p>
      <h1 className="mt-3 font-grotesk text-5xl font-bold text-ivory md:text-6xl">{project.name}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{project.description}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-champagne/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-champagne">
          {project.status}
        </span>
        {project.stack.map((s) => (
          <span key={s} className="rounded-full border border-ivory/15 px-3 py-1 font-mono text-[11px] text-chrome">
            {s}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-ivory underline decoration-champagne/60 underline-offset-4"
        >
          {project.linkLabel}
        </a>
      )}

      <div className="mt-20 flex flex-col gap-14">
        {caseStudyQuestions.map(({ key, label }) => {
          const value = project.caseStudy[key];
          return (
            <section key={key} className="border-t border-ivory/10 pt-6">
              <h2 className="font-grotesk text-sm font-semibold uppercase tracking-wider text-chrome">{label}</h2>
              {value ? (
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-ivory">{value}</p>
              ) : (
                <p className="mt-3 max-w-2xl border-l-2 border-dashed border-ivory/20 pl-4 text-sm italic text-muted">
                  Pending — Paridhi hasn&rsquo;t supplied a verified answer for this yet.
                </p>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-24 border-t border-ivory/10 pt-10">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">Next</p>
        <Link href={`/work/${next.slug}`} className="mt-2 block font-grotesk text-3xl font-semibold text-ivory hover:text-champagne">
          {next.name} &rarr;
        </Link>
      </div>
    </main>
  );
}
