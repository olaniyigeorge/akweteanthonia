export function HeroSection() {
  return (
    <section className="hero-frame">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            <span className="hero-line-mask">
              <span className="hero-reveal hero-reveal-word-1">ANTHONIA</span>
            </span>
            <span className="hero-line-mask">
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

          <div className="hero-pills" aria-label="Core roles">
            <span className="hero-pill hero-pill-1">EXECUTIVE ASSISTANT</span>
            <span className="hero-pill hero-pill-2">ADMINISTRATION</span>
            <span className="hero-pill hero-pill-3">CUSTOMER EXPERIENCE</span>
          </div>

          <a
            className="resume-button"
            href="mailto:akwetekayi@gmail.com?subject=Please%20share%20your%20resume"
          >
            <span className="resume-button-label">VIEW MY RESUME</span>
          </a>
        </div>

        <div className="hero-media">
          <div className="hero-arch-wrap">
            <div className="hero-arch-outline" aria-hidden="true" />
            <div className="hero-photo">
              <img
                src="/hero-anthonia.jpg"
                alt="Anthonia Akouete, operations specialist"
                width={848}
                height={940}
              />
            </div>
            <div className="hero-exp-badge">
              <strong>9+</strong>
              <span>
                YEARS OF
                <br />
                PROFESSIONAL
                <br />
                EXPERIENCE
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-ribbon" aria-hidden="true">
        <div className="hero-ribbon-inner">
          <span>OPERATIONS</span>
          <i />
          <span>ADMINISTRATION</span>
          <i />
          <span>CUSTOMER EXPERIENCE</span>
        </div>
      </div>
    </section>
  );
}
