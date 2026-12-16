export function GraphicDesignsSection() {
  return (
    <section className="design-frame">
      <div className="design-inner">
        <div className="design-copy">
          <h2>GRAPHIC DESIGNS</h2>
          <p>
            Created visually engaging social media graphics, promotional flyers,
            and digital marketing materials using Canva. My work included
            designing campaign visuals for internet packages, seasonal
            promotions, and customer awareness initiatives.
          </p>
          <a
            className="design-cta"
            href="mailto:akwetekayi@gmail.com?subject=Design%20portfolio"
          >
            VIEW MY DESIGNS
          </a>
        </div>
        <div className="poster-grid">
          <img
            src="/design-1.jpg"
            alt="Afrieta Fast WiFi for Every Need promotional social media graphic"
            width={394}
            height={389}
          />
          <img
            src="/design-2.jpg"
            alt="Afrieta Redefine What Fast Internet Feels Like promotional social media graphic"
            width={378}
            height={377}
          />
          <img
            src="/design-3.jpg"
            alt="Afrieta Milpark Mews year-end promotional flyer"
            width={364}
            height={458}
          />
          <img
            src="/design-4.jpg"
            alt="Afrieta Web Connect internet package flyer"
            width={355}
            height={446}
          />
        </div>
      </div>
    </section>
  );
}
