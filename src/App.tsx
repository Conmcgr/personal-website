import { LINKS } from "./config";
import { WarRoom } from "./demo/WarRoom";

function Header() {
  return (
    <header className="site-header">
      <a className="site-header__name" href="#top">
        Connor McGraw
      </a>
      <nav aria-label="Sections">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <h1>
        Software that makes calls
        <br />
        it can defend.
      </h1>
      <p className="hero__lede">
        I study computer science at the University of Chicago and build tools
        that turn messy data into decisions — a fantasy-football agent that
        argues for its picks, a weekly digest that reads the noise so I don't
        have to.
      </p>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-label">
        Projects
      </h2>

      <article className="project">
        <h3>Fantasy Football Agent</h3>
        <p className="project__meta">
          Python · PostgreSQL / Supabase · ESPN data
        </p>
        <p>
          A proactive assistant that watches my league and recommends lineup
          and waiver moves — or explicitly recommends doing nothing. Every
          recommendation is stored with its evidence and graded later, so the
          system can be argued with.
        </p>
        <p>
          It has ingested fourteen seasons of league history — more than 5,700
          transactions — and measures each manager's waiver, trade, and lineup
          tendencies. In backtests, its lineup optimizer beat the lineups we
          actually started, and its FAAB bidding rule won most contested
          claims.
        </p>
        <p className="project__links">
          <a href={LINKS.espnAssistant}>Repository</a>
        </p>
        <WarRoom />
      </article>

      <article className="project">
        <h3>Tech Intelligence</h3>
        <p className="project__meta">
          Next.js · TypeScript · Claude · Supabase · Vercel
        </p>
        <p>
          A weekly AI-and-tech digest I built for myself. It pulls Hacker
          News, arXiv, and newsletter feeds, scores each item for relevance,
          and writes a short analysis of the ones worth reading. The whole
          pipeline runs unattended on GitHub Actions and is ready to read in a
          web app.
        </p>
        <p className="project__links">
          <a href={LINKS.newsApp}>Repository</a>
        </p>
      </article>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading" className="section-label">
        About
      </h2>
      <p>
        I'm a Bay Area native studying computer science at the University of
        Chicago. I've interned as a forward-deployed engineer at Palantir, a
        software development engineer at AWS, and a software engineering
        fellow at Pear VC, and I've done computer-vision research at the
        Perception and Learning Systems Lab at Toyota Technological Institute
        at Chicago.
      </p>
      <p>
        I like building small systems that earn trust by showing their work.
        Away from the keyboard: basketball, weightlifting, baking, fantasy
        football, restaurants, and the occasional juggling practice.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-label">
        Contact
      </h2>
      <ul className="contact-list">
        <li>
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </li>
        <li>
          <a href={LINKS.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={LINKS.github}>GitHub</a>
        </li>
        {LINKS.resume && (
          <li>
            <a href={LINKS.resume}>Resume</a>
          </li>
        )}
      </ul>
    </section>
  );
}

const YEAR = new Date().getFullYear();

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer>
        <p>© {YEAR} Connor McGraw</p>
      </footer>
    </>
  );
}
