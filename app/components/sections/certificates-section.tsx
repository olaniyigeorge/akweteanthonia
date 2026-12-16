export function CertificatesSection() {
  return (
    <section className="cert-frame">
      <div className="cert-inner">
        <h2>CERTIFICATES</h2>
        <div className="cert-grid">
          <a
            href="https://savanna.alxafrica.com/certificates/pBcXGTZx93"
            target="_blank"
            rel="noreferrer"
            className="cert-card"
          >
            <img
              src="/cert-virtual-assistant.jpg"
              alt="ALX Virtual Assistant Certificate of Achievement awarded to Anthonia Akouete"
              width={771}
              height={433}
            />
          </a>
          <a
            href="https://savanna.alxafrica.com/certificates/p39NMHMsLP"
            target="_blank"
            rel="noreferrer"
            className="cert-card"
          >
            <img
              src="/cert-professional-foundations.jpg"
              alt="ALX Professional Foundations Certificate of Completion awarded to Anthonia Akouete"
              width={790}
              height={439}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
