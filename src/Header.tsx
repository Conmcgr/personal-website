import { LINKS } from "./config";

export function Header({ current }: { current: "home" | "projects" | "experience" }) {
  return (
    <header className="header">
      <a className="header__name" href="/">
        Connor McGraw
      </a>
      <nav aria-label="Pages">
        <a
          href="/projects"
          aria-current={current === "projects" ? "page" : undefined}
        >
          Projects
        </a>
        <a
          href="/experience"
          aria-current={current === "experience" ? "page" : undefined}
        >
          Experience
        </a>
        <a href={`mailto:${LINKS.email}`}>Contact</a>
      </nav>
    </header>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.08-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="m3 7 9 6 9-6"
      />
    </svg>
  );
}

export function SocialLinks() {
  return (
    <ul className="social">
      <li>
        <a href={LINKS.github} aria-label="GitHub">
          <GitHubIcon />
        </a>
      </li>
      <li>
        <a href={LINKS.linkedin} aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href={`mailto:${LINKS.email}`} aria-label="Email">
          <MailIcon />
        </a>
      </li>
    </ul>
  );
}
