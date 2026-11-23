import { Header } from "./Header";

const JOBS = [
  {
    place: "Palantir",
    when: "Summer 2026, New York",
    what: "Forward deployed engineering intern. Construction and utilities.",
  },
  {
    place: "AWS",
    when: "Summer 2025, Austin",
    what: "Software engineering intern. RDS software deployment architecture.",
  },
  {
    place: "Perception and Learning Systems Lab, TTIC",
    when: "Spring 2025, Chicago",
    what: "Research assistant. Vision Transformers for high-resolution images.",
  },
  {
    place: "Pear VC",
    when: "2024 to 2025, San Francisco",
    what: "Engineering fellow. Automating investment processes.",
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
