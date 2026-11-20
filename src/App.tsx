import { Header, SocialLinks } from "./Header";

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header current="home" />
      <main className="hero" id="content">
        <SocialLinks />
        <img
          className="hero__photo"
          src="/headshot.jpeg"
          alt="Connor McGraw"
          width={176}
          height={176}
        />
        <h1 className="hero__greeting">Hi, I'm Connor.</h1>
        <p className="hero__intro">
          I study computer science at the University of Chicago.
        </p>
        <p className="hero__sub">
          I grew up in the Bay Area. Right now I'm into basketball, lifting,
          and finding a good place to eat.
        </p>
      </main>
    </div>
  );
}
