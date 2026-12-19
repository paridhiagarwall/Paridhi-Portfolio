import { facts } from '@/content/education';

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">The next idea starts here.</h2>
          <ul className="mt-10 divide-y divide-line border-y border-line text-lg">
            <li>
              <a href={`mailto:${facts.email}`} className="block py-4 break-all hover:underline">
                {facts.email}
              </a>
            </li>
            <li>
              <a href={facts.linkedin} target="_blank" rel="noopener" className="block py-4 hover:underline">
                {facts.linkedin.replace('https://', '')}
              </a>
            </li>
            <li>
              <a href={facts.github} target="_blank" rel="noopener" className="block py-4 hover:underline">
                {facts.github.replace('https://', '')}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
