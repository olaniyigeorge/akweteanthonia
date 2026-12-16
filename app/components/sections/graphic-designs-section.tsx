export function GraphicDesignsSection() {
  return (
    <section className="design-frame" id="designs">
      <div className="section-inner">
        <div className="design-header">
          <h2>
            GRAPHIC
            <br />
            DESIGNS
          </h2>
          <div className="design-copy">
            <p>
              Created visually engaging social media graphics, promotional
              flyers, and digital marketing materials using Canva. My work
              included designing campaign visuals for internet packages,
              seasonal promotions, and customer awareness initiatives.
            </p>
            <a
              className="design-cta"
              href="mailto:akwetekayi@gmail.com?subject=Design%20portfolio"
            >
              VIEW MY DESIGNS
            </a>
          </div>
        </div>

        <div className="poster-fan">
          <div className="poster-tile poster-tile-1">
            <img
              src="/design-1.jpg"
              alt="Afrieta Fast WiFi for Every Need promotional social media graphic"
              width={394}
              height={389}
              data-zoomable="true"
            />
          </div>
          <div className="poster-tile poster-tile-2">
            <img
              src="/design-2.jpg"
              alt="Afrieta Redefine What Fast Internet Feels Like promotional social media graphic"
              width={378}
              height={377}
              data-zoomable="true"
            />
          </div>
          <div className="poster-tile poster-tile-3">
            <img
              src="/design-3.jpg"
              alt="Afrieta Milpark Mews year-end promotional flyer"
              width={364}
              height={458}
              data-zoomable="true"
            />
          </div>
          <div className="poster-tile poster-tile-4">
            <img
              src="/design-4.jpg"
              alt="Afrieta Web Connect internet package flyer"
              width={355}
              height={446}
              data-zoomable="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
