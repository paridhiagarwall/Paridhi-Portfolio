import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Hero3D from './components/Hero3D';
import Cursor from './components/Cursor';
import Magnetic from './components/Magnetic';
import { gsap, ScrollTrigger } from './lib/gsap';
import { initSmoothScroll, scrollToHash } from './lib/smoothScroll';

function useYear() {
  return new Date().getFullYear();
}

function useTilt(maxDeg = 7) {
  const ref = useRef<HTMLElement>(null);
  const quick = useRef<{ rx: ReturnType<typeof gsap.quickTo>; ry: ReturnType<typeof gsap.quickTo> } | null>(null);

  function onMouseMove(e: MouseEvent) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    if (!quick.current) {
      quick.current = {
        rx: gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' }),
        ry: gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' }),
      };
    }
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    quick.current.ry(px * maxDeg);
    quick.current.rx(-py * maxDeg);
  }

  function onMouseLeave() {
    quick.current?.rx(0);
    quick.current?.ry(0);
  }

  return { ref, onMouseMove, onMouseLeave };
}

function TaglineReveal() {
  const text = "Good products are not luck. They come from clear requirements, fast prototypes and teams that trust the plan.";
  const words = text.split(' ');
  const ref = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tagline-section">
      <div className="tagline-inner">
        <p className="tagline-text" ref={ref}>
          {words.map((w, i) => (
            <span
              key={i}
              className={`tword${active ? ' active' : ''}`}
              style={{ transitionDelay: `${i * 45}ms` }}
            >
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const year = useYear();
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tilt1 = useTilt();
  const tilt2 = useTilt();

  useEffect(() => {
    const cleanupScroll = initSmoothScroll();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      return cleanupScroll;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-text').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } }
        );
      });

      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((el) => {
        const marker = el.querySelector('.timeline-marker');
        const content = el.querySelector('.timeline-content');
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } })
          .fromTo(marker, { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' })
          .fromTo(content, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
      });

      gsap.utils.toArray<HTMLElement>('.work-row').forEach((el) => {
        const mark = el.querySelector('.work-mark');
        const content = el.querySelector('.work-content');
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } })
          .fromTo(mark, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
          .fromTo(content, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');
      });

      gsap.from('.skills-row', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.skills-list', start: 'top 80%' },
      });

      gsap.from('.awards li', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.awards', start: 'top 85%' },
      });

      gsap.from('.contact-list li', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.contact-list', start: 'top 85%' },
      });

      if (progressBarRef.current) {
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        });
      }
    });

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
      cleanupScroll();
    };
  }, []);

  function navTo(hash: string) {
    return (e: MouseEvent) => {
      e.preventDefault();
      setNavOpen(false);
      scrollToHash(hash);
    };
  }

  return (
    <>
      <Cursor />
      <div className="scroll-progress" ref={progressBarRef} aria-hidden="true" />
      <header className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo" onClick={navTo('#top')}>PA</a>
          <nav className={`nav-links${navOpen ? ' open' : ''}`}>
            <a href="#about" onClick={navTo('#about')}>About</a>
            <a href="#experience" onClick={navTo('#experience')}>Experience</a>
            <a href="#work" onClick={navTo('#work')}>Work</a>
            <a href="#skills" onClick={navTo('#skills')}>Skills</a>
            <a href="#contact" onClick={navTo('#contact')}>Contact</a>
          </nav>
          <Magnetic strength={0.4}>
            <a href="#contact" className="btn btn-small btn-primary nav-cta" onClick={navTo('#contact')}>Hire me</a>
          </Magnetic>
          <button className="nav-toggle" aria-label="Open menu" onClick={() => setNavOpen((o) => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-main">
              <h1>Paridhi Agarwal</h1>
              <p className="hero-role">Product Manager building AI products across industries.</p>
              <p className="hero-sub">
                I turn product ideas into shipped features. I write PRDs, prototype with Claude Code,
                Codex and other AI coding tools, and lead teams from mockup to release.
              </p>
              <div className="hero-actions">
                <Magnetic>
                  <a href="#work" className="btn btn-primary" onClick={navTo('#work')}>View my work</a>
                </Magnetic>
                <Magnetic>
                  <a href="#contact" className="btn btn-ghost" onClick={navTo('#contact')}>Get in touch</a>
                </Magnetic>
                <a href="Paridhi_Agarwal_PM.pdf" className="btn btn-text" target="_blank" rel="noopener">
                  Download resume
                </a>
              </div>
              <dl className="hero-facts">
                <div><dt>Experience</dt><dd>4.5+ years in product</dd></div>
                <div><dt>Based in</dt><dd>Pune, India</dd></div>
                <div><dt>Education</dt><dd>MBA, University of Delhi</dd></div>
              </dl>
            </div>
            <div className="hero-stage">
              <Hero3D />
              <p className="hero-stage-caption">Drag to look around.</p>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-inner">
            <h2>About</h2>
            <p className="about-text">
              I'm a Product Manager with 4.5+ years building AI products across SaaS and CRM. I currently lead a
              team of seven at <strong>Geta AI Labs</strong>, writing PRDs and user stories for AI agent products and
              taking <strong>15+ features</strong> from mockup to release with engineering. I use{' '}
              <strong>Claude Code, Codex and other AI coding tools</strong> for prototyping, cutting prototyping time
              by <strong>40%</strong> and feature turnaround by <strong>58%</strong>, and <strong>n8n</strong> for
              workflow automation. Before this, I was an Associate Product Manager at <strong>LiaPlus AI</strong> and{' '}
              <strong>Synoriq</strong>, delivering voice AI and enterprise platforms for{' '}
              <strong>5+ enterprise clients</strong>.
            </p>
          </div>
        </section>

        <TaglineReveal />

        <section className="section section-alt" id="experience">
          <div className="section-inner">
            <h2>Experience</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-head">
                    <h3>Product Manager</h3>
                    <span className="timeline-date">Sep 2025 — Present</span>
                  </div>
                  <p className="timeline-company">Geta AI Labs, Pune, India</p>
                  <ul>
                    <li>Write PRDs and user stories for 6+ AI product modules spanning Web, WhatsApp, Voice Agents and automation.</li>
                    <li>Lead requirements discovery across teams for 10+ AI features, boosting delivery predictability by 20%.</li>
                    <li>Manage a team of seven, assigning module ownership and sprint scope for each release.</li>
                    <li>Take 15+ features from mockup and wireframe to release, working with engineering through build and validation.</li>
                    <li>Use Claude Code, Codex and other AI coding tools to turn requirements into working interfaces, cutting prototyping time by 40%.</li>
                    <li>Build 6+ Power BI dashboards and success metrics that guide roadmap decisions.</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-head">
                    <h3>Associate Product Manager</h3>
                    <span className="timeline-date">Dec 2024 — Aug 2025</span>
                  </div>
                  <p className="timeline-company">LiaPlus AI, New Delhi, India</p>
                  <ul>
                    <li>Owned product vision and roadmap for a multilingual AI Voice solution spanning five languages for enterprise clients.</li>
                    <li>Converted 100+ support tickets and customer conversations into user stories and acceptance criteria.</li>
                    <li>Contributed to the MeitY Mitra launch (2025), improving citizen query resolution by 60%.</li>
                    <li>Collected user feedback through surveys and interviews, lifting NPS by 58% within 45 days.</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-head">
                    <h3>Associate Product Manager</h3>
                    <span className="timeline-date">May 2022 — Dec 2024</span>
                  </div>
                  <p className="timeline-company">Synoriq, Jaipur, India</p>
                  <ul>
                    <li>Managed implementation of lending platforms (LMS and LOS) for 5+ enterprise clients.</li>
                    <li>Wrote BRDs, product specs and user stories that cut development rework by 60%.</li>
                    <li>Ran client discovery and competitive analysis, driving a 57% KPI improvement.</li>
                    <li>Held CSAT at 92%+ across clients; won the On-time LMS Delivery Award, 2023.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-inner">
            <h2>Work</h2>
            <p className="section-intro">Two projects I've built. I'll add more as I create them.</p>
            <div className="work-list">
              <article className="work-row" ref={tilt1.ref} onMouseMove={tilt1.onMouseMove} onMouseLeave={tilt1.onMouseLeave}>
                <div className="work-mark">
                  <img src="assets/logos/signalprompt-logo.png" alt="SignalPrompt logo" />
                </div>
                <div className="work-content">
                  <span className="work-pill">Full-stack, live product</span>
                  <h3 className="work-title">SignalPrompt</h3>
                  <p className="work-desc">AI SaaS platform. Frontend and backend fully built, with recurring billing live.</p>
                  <a href="https://signal-prompt.vercel.app/" className="work-link" target="_blank" rel="noopener">
                    View live product
                  </a>
                </div>
              </article>
              <article className="work-row" ref={tilt2.ref} onMouseMove={tilt2.onMouseMove} onMouseLeave={tilt2.onMouseLeave}>
                <div className="work-mark">
                  <img src="assets/logos/converse-ai-logo.svg" alt="Converse AI logo" />
                </div>
                <div className="work-content">
                  <span className="work-pill">Frontend prototype</span>
                  <h3 className="work-title">Converse AI</h3>
                  <p className="work-desc">Conversational AI product. Frontend prototype, backend not yet built.</p>
                  <a href="https://converseai-vercelapp.vercel.app/" className="work-link" target="_blank" rel="noopener">
                    View prototype
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="skills">
          <div className="section-inner">
            <h2>Skills</h2>
            <div className="skills-list">
              <div className="skills-row">
                <h3>Product management</h3>
                <p>Product strategy, product discovery, roadmapping, PRD/BRD, feature prioritization, A/B testing, stakeholder management, cross functional alignment, change management, enterprise SaaS.</p>
              </div>
              <div className="skills-row">
                <h3>Business analysis and agile</h3>
                <p>Requirement gathering, user stories, functional specifications, process mapping, gap analysis, UAT, backlog grooming, agile/scrum.</p>
              </div>
              <div className="skills-row">
                <h3>AI and prototyping</h3>
                <p>Claude Code, Codex, prototyping, wireframing, UI/UX, Figma, generative AI, conversational AI, AI agents, prompt engineering, LLMs (ChatGPT, Claude, Gemini).</p>
              </div>
              <div className="skills-row">
                <h3>Automation and APIs</h3>
                <p>n8n, Zapier, webhooks, REST APIs, Postman, Playwright, CRM integration, system architecture diagrams, WhatsApp API.</p>
              </div>
              <div className="skills-row">
                <h3>Data and analytics</h3>
                <p>SQL, Power BI, advanced Excel, product analytics.</p>
              </div>
              <div className="skills-row">
                <h3>Tools</h3>
                <p>Jira, Confluence, Azure DevOps, GitHub, Miro.</p>
              </div>
            </div>
            <div className="awards">
              <h3>Awards and recognition</h3>
              <ul>
                <li><strong>MeitY Mitra launch contributor</strong> <span>60% lift in query resolution, 2025</span></li>
                <li><strong>On-time LMS Delivery Award</strong> <span>On-time client rollouts, 2023</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-orb" aria-hidden="true" />
          <div className="section-inner contact-inner">
            <h2 className="light">Let's talk</h2>
            <p className="contact-lead">Open to Product Manager roles in AI and SaaS, across industries. Reach out directly.</p>
            <ul className="contact-list">
              <li><a href="mailto:paridhi.pm.agarwal@gmail.com">paridhi.pm.agarwal@gmail.com</a></li>
              <li><a href="tel:+918875137569">+91 8875137569</a></li>
              <li><a href="https://linkedin.com/in/paridhiagarwall" target="_blank" rel="noopener">linkedin.com/in/paridhiagarwall</a></li>
              <li><a href="https://github.com/paridhiagarwall" target="_blank" rel="noopener">github.com/paridhiagarwall</a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {year} Paridhi Agarwal. Built by me.</p>
      </footer>
    </>
  );
}
