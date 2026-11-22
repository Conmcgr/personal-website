import { LINKS } from "./config";
import { Header } from "./Header";

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="shot">
      <img src={src} alt={alt} width={1200} height={750} loading="lazy" />
    </figure>
  );
}

export default function Projects() {
  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header current="projects" />
      <main className="content" id="content">
        <section className="intro">
          <h1>Projects</h1>
        </section>

        <section aria-labelledby="ffa-heading">
          <h2 id="ffa-heading">Fantasy Football Agent</h2>
          <p className="meta">Python · PostgreSQL and Supabase · ESPN data</p>
          <Shot
            src="/projects/fantasy-football-agent.png"
            alt="Terminal output from the agent reviewing close lineup calls and waiver claims"
          />
          <p>
            A tool for my ESPN fantasy league that suggests lineup and waiver
            moves, and tells me to do nothing when there is no real upgrade. It
            logs the data behind each recommendation and grades the outcome once
            the week is over.
          </p>
          <p>
            I loaded 14 seasons of our league's history and over 5,700 transactions
            into Postgres to track how different managers bid on waivers, trade,
            and set lineups. In backtests, the lineup optimizer outscored what we
            actually started, and the FAAB bidding rule won most contested claims.
          </p>
          <p className="repo-link">
            <a href={LINKS.espnAssistant}>Repository</a>
          </p>
        </section>

        <section aria-labelledby="ti-heading">
          <h2 id="ti-heading">Tech Intelligence</h2>
          <p className="meta">
            Next.js · TypeScript · Claude · Supabase · Vercel
          </p>
          <Shot
            src="/projects/tech-intelligence.png"
            alt="The weekly digest page with featured stories and why they matter"
          />
          <p>
            A weekly tech and AI digest I built to cut down on feed scrolling.
            Every Sunday, a GitHub Actions job pulls posts from Hacker News,
            arXiv, and a few newsletters, filters for what I actually care about,
            and writes up short takeaways in a Next.js app where I can follow up
            with questions.
          </p>
          <p className="repo-link">
            <a href={LINKS.newsApp}>Repository</a>
          </p>
        </section>

        <section aria-labelledby="transformer-heading">
          <h2 id="transformer-heading">Transformer from Scratch</h2>
          <p className="meta">Python · PyTorch</p>
          <Shot
            src="/projects/transformer.png"
            alt="Hand-written backward pass for multi-head attention in PyTorch"
          />
          <p>
            A Vision Transformer implemented in PyTorch with custom forward and
            backward passes for multi-head self-attention written by hand instead
            of using autograd.
          </p>
          <p className="repo-link">
            <a href={LINKS.transformer}>Repository</a>
          </p>
        </section>

        <section aria-labelledby="lzw-heading">
          <h2 id="lzw-heading">LZW Compressor</h2>
          <p className="meta">C</p>
          <Shot
            src="/projects/lzw.png"
            alt="Compressing War and Peace to 39 percent of its size and decoding it back"
          />
          <p>
            A command-line LZW encoder and decoder written in C. Supports
            configurable bit widths, bit-packing, and dictionary pruning when the
            table fills up.
          </p>
          <p className="repo-link">
            <a href={LINKS.lzwCompressor}>Repository</a>
          </p>
        </section>
      </main>
    </div>
  );
}
