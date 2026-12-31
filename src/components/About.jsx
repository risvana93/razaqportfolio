import { marqueeLeft, marqueeRight } from "../data.js";

function MarqueeRow({ items, direction }) {
  return (
    <div className={`marquee-row ${direction}`}>
      <div className="marquee-track">
        {items.map((item) => (
          <figure key={`${direction}-${item.src}`}>
            <img src={item.src} alt={item.alt} />
          </figure>
        ))}
        {items.map((item) => (
          <figure key={`${direction}-dup-${item.src}`} aria-hidden="true">
            <img src={item.src} alt="" />
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <figure className="portrait">
            <img src="/assets/work/about-camera.jpg" alt="Abdul Razaq holding a cinema camera" />
          </figure>
          <div className="about-text">
            <p className="eyebrow">About</p>
            <h2 className="about-title">
              India & UAE,
              <br />
              behind the lens.
            </h2>
            <p className="bio">
              Hello, I’m Abdul Razaq, a photographer, videographer, and editor based in India and the UAE.
              I capture the essence of life through stills and motion, with a focus on{" "}
              <em>fashion, food, product, and events</em>.
            </p>
            <p className="bio">
              I previously contributed to Catseye Film Production Company, where I sharpened my craft in
              film production. I work with Adobe Premiere Pro, Final Cut, Photoshop, and Lightroom.
            </p>
            <p className="does">
              <span>Fashion</span>
              <span>Food</span>
              <span>Product</span>
              <span>Events</span>
              <span>Film</span>
              <span>Editing</span>
            </p>
          </div>
        </div>

        <dl className="slate">
          <div>
            <dt>Name</dt>
            <dd>Abdul Razaq</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>India · UAE</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Stills, film & edit</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>Premiere / Lightroom</dd>
          </div>
        </dl>
      </div>

      <section className="onset" aria-label="Selected frames">
        <div className="wrap onset-head">
          <p className="eyebrow">On set</p>
        </div>
        <div className="marquee">
          <MarqueeRow items={marqueeLeft} direction="to-left" />
          <MarqueeRow items={marqueeRight} direction="to-right" />
        </div>
      </section>
    </section>
  );
}
