export function CertificatesSection() {
  return (
    <section className="cert-frame" id="certificates">
      <div className="section-inner">
        <h2>CERTIFICATES</h2>
        <div className="cert-grid">
          <a
            href="https://savanna.alxafrica.com/certificates/pBcXGTZx93"
            target="_blank"
            rel="noreferrer"
            className="cert-card cert-card-left"
          >
            <div className="cert-card-media">
              <img
                src="/cert-virtual-assistant.jpg"
                alt="ALX Virtual Assistant Certificate of Achievement awarded to Anthonia Akouete"
                width={771}
                height={433}
              />
            </div>
            <div className="cert-card-caption">
              <strong>ALX Virtual Assistant</strong>
              <span>Certificate of Achievement</span>
            </div>
          </a>

          <a
            href="https://savanna.alxafrica.com/certificates/p39NMHMsLP"
            target="_blank"
            rel="noreferrer"
            className="cert-card cert-card-right"
          >
            <div className="cert-card-media">
              <img
                src="/cert-professional-foundations.jpg"
                alt="ALX Professional Foundations Certificate of Completion awarded to Anthonia Akouete"
                width={790}
                height={439}
              />
            </div>
            <div className="cert-card-caption">
              <strong>ALX Professional Foundations</strong>
              <span>Certificate of Completion</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
