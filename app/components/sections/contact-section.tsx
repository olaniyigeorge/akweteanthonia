export function ContactSection() {
  return (
    <section className="contact-frame" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <h2>CONTACT ME</h2>
          <p>
            <b>Tel:</b> <a href="tel:+2349124268384">+2349124268384</a>
          </p>
          <p>
            <b>Email:</b>{" "}
            <a href="mailto:akwetekayi@gmail.com">akwetekayi@gmail.com</a>
          </p>
        </div>
        <div className="contact-portrait">
          <img
            src="/contact-anthonia.jpg"
            alt="Portrait of Anthonia Akouete"
            width={545}
            height={748}
          />
        </div>
      </div>
    </section>
  );
}
