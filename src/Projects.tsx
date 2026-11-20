import { LINKS } from "./config";
import { Header } from "./Header";
import { WarRoom } from "./demo/WarRoom";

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
          <p>
            A proactive assistant that watches my fantasy league and recommends
            lineup and waiver moves, or explicitly recommends doing nothing.
            Every recommendation is stored with its evidence and graded later,
            so the system can be argued with.
          </p>
          <p>
            It has ingested fourteen seasons of league history and more than
            5,700 transactions, and it measures each manager's waiver, trade,
            and lineup tendencies. In backtests its lineup optimizer beat the
            lineups we actually started, and its FAAB bidding rule won most
            contested claims.
          </p>
          <p className="repo-link">
            <a href={LINKS.espnAssistant}>Repository</a>
          </p>
          <WarRoom />
        </section>

        <section aria-labelledby="ti-heading">
          <h2 id="ti-heading">Tech Intelligence</h2>
          <p className="meta">
            Next.js · TypeScript · Claude · Supabase · Vercel
          </p>
          <p>
            A weekly AI and tech digest I built for myself. It pulls Hacker
            News, arXiv, and newsletter feeds, scores each item for relevance,
            and writes a short analysis of the ones worth reading. The pipeline
            runs unattended on GitHub Actions and is ready to read in a web
            app.
          </p>
          <p className="repo-link">
            <a href={LINKS.newsApp}>Repository</a>
          </p>
        </section>

        <section aria-labelledby="transformer-heading">
          <h2 id="transformer-heading">Transformer from Scratch</h2>
          <p className="meta">Python · PyTorch</p>
          <p>
            A transformer built in PyTorch, with forward and backward passes
            written by hand.
          </p>
          <p className="repo-link">
            <a href={LINKS.transformer}>Repository</a>
          </p>
        </section>

        <section aria-labelledby="lzw-heading">
          <h2 id="lzw-heading">LZW Compressor</h2>
          <p className="meta">C</p>
          <p>
            An implementation of LZW compression in C, with dictionary pruning
            and bit-packing.
          </p>
          <p className="repo-link">
            <a href={LINKS.lzwCompressor}>Repository</a>
          </p>
        </section>
      </main>
    </div>
  );
}
