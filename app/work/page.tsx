import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Work from '@/components/Work';
import { capabilities } from '@/content/skills';

export const metadata: Metadata = {
  title: 'Things I Built',
  description: 'SignalPrompt, a live product Paridhi runs end to end, and Converse.ai, a design mockup.',
};

const PAINT = '#2c5f63';

export default function WorkPage() {
  return (
    <>
      <Nav initial="#skills" />
      {/* The door frame you walked through, in the paint of that door. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] hidden rounded-[2.5rem] border-4 lg:block"
        style={{ borderColor: PAINT, boxShadow: `0 0 0 3rem ${PAINT}` }}
      />
      <main className="px-6 pt-28 pb-28 md:px-10 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <Link href="/#skills" className="mb-6 inline-block underline underline-offset-4 lg:hidden">
            Back to the doors
          </Link>
        </div>
        <Work />
        <div className="mx-auto max-w-6xl">
          <Link
            href={`/skills/${capabilities[0].id}`}
            className="mt-20 block border-t border-line pt-8 text-3xl font-semibold tracking-tight hover:underline md:text-5xl"
          >
            <span className="mb-2 block text-lg font-normal tracking-normal text-soft">Next door</span>
            {capabilities[0].title}
          </Link>
        </div>
      </main>
      <Link
        href="/#skills"
        className="fixed bottom-5 left-5 z-40 hidden rounded-full border border-line bg-surface px-5 py-2.5 font-medium shadow-lg lg:block"
      >
        Back to the doors
      </Link>
    </>
  );
}
