import { Header } from "./Header";

const JOBS = [
  {
    place: "Palantir",
    when: "Summer 2026, New York",
    what: "Forward deployed engineering intern. I built apps for wildfire response and a system that keeps customers posted during power outages.",
  },
  {
    place: "AWS",
    when: "Summer 2025, Austin",
    what: "Software engineering intern, building internal APIs in Java and Kotlin.",
  },
  {
    place: "Perception and Learning Systems Lab, TTIC",
    when: "Spring 2025, Chicago",
    what: "Research assistant working on a Vision Transformer for high-resolution images and video.",
  },
  {
    place: "Pear VC",
    when: "2024 to 2025, San Francisco",
    what: "Engineering fellow. I automated how pitch decks come in and built the app investors used to sign up for Demo Day.",
  },
];

export default function Experience() {
  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header current="experience" />
      <main className="content" id="content">
        <section className="intro">
          <h1>Experience</h1>
        </section>
        <section>
          <ul className="jobs">
            {JOBS.map((job) => (
              <li key={job.place}>
                <h2>{job.place}</h2>
                <p className="meta">{job.when}</p>
                <p>{job.what}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
