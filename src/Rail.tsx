import { LINKS } from "./config";

export function Rail({ current }: { current: "home" | "projects" }) {
  return (
    <aside className="rail">
      <img
        className="rail__photo"
        src="/headshot.jpeg"
        alt="Connor McGraw"
        width={84}
        height={86}
      />
      <h1 className="rail__name">Connor McGraw</h1>
      <nav aria-label="Pages">
        <a href="/" aria-current={current === "home" ? "page" : undefined}>
          Home
        </a>
        <a
          href="/projects"
          aria-current={current === "projects" ? "page" : undefined}
        >
          Projects
        </a>
      </nav>
      <ul className="rail__contact">
        <li>
          <a href={`mailto:${LINKS.email}`}>Email</a>
        </li>
        <li>
          <a href={LINKS.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={LINKS.github}>GitHub</a>
        </li>
      </ul>
    </aside>
  );
}
