import { LINKS } from "./config";
import { Rail } from "./Rail";

const EXPERIENCE = [
  { place: "Palantir", role: "Forward Deployed Engineer intern" },
  { place: "AWS", role: "Software Development Engineer intern" },
  { place: "Pear VC", role: "Software Engineering Fellow" },
  {
    place: "Perception and Learning Systems Lab, TTIC",
    role: "Computer vision research assistant",
  },
];

function Intro() {
  return (
    <section className="intro" id="top">
      <p>
        Hi, I'm Connor. I study computer science at the University of Chicago
        and grew up in the Bay Area.
      </p>
      <p>
        Outside of work: basketball, weightlifting, baking, good restaurants,
        and occasional juggling practice.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <div className="row">
        <span className="row__where">University of Chicago</span>
        <span className="row__what">
          Computer science, bachelor's and master's programs
        </span>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      {EXPERIENCE.map((e) => (
        <div className="row" key={e.place}>
          <span className="row__where">{e.place}</span>
          <span className="row__what">{e.role}</span>
        </div>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <ul className="links">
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

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Rail current="home" />
      <main className="content" id="content">
        <Intro />
        <Education />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
