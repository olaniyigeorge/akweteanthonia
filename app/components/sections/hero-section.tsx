export function HeroSection() {
  return (
    <section className="hero-frame">
      <div className="hero-copy">
        <img
          className="monogram"
          src="/logo-mark-white.png"
          alt="Anthonia Akouete logo mark"
          width={773}
          height={538}
        />
        <h1>
          <span className="hero-word-mask">
            <span className="hero-reveal hero-reveal-word-1">ANTHONIA</span>
          </span>{" "}
          <span className="hero-word-mask">
            <span className="hero-reveal hero-reveal-word-2">AKOUETE</span>
          </span>
        </h1>
        <p className="role">
          <span className="hero-line-mask">
            <span className="hero-reveal hero-reveal-role">
              OPERATIONS SPECIALIST
            </span>
          </span>
        </p>
        <p className="hero-skills">
          <span className="hero-line-mask">
            <span className="hero-reveal hero-reveal-skills-1">
              EXECUTIVE ASSISTANT | ADMINISTRATION |
            </span>
          </span>
          <span className="hero-line-mask">
            <span className="hero-reveal hero-reveal-skills-2">
              CUSTOMER EXPERIENCE
            </span>
          </span>
        </p>
        <a
          className="resume-button"
          href="mailto:akwetekayi@gmail.com?subject=Please%20share%20your%20resume"
        >
          <span className="resume-button-label">VIEW MY RESUME</span>
        </a>
      </div>
      <div className="hero-photo">
        <img
          src="/hero-anthonia.jpg"
          alt="Anthonia Akouete, operations specialist"
          width={848}
          height={940}
        />
      </div>
    </section>
  );
}
