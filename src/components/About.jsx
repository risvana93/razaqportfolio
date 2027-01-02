import { marqueeLeft, marqueeRight } from "../data.js";

function MarqueeRow({ items, direction, onOpenPhoto }) {
  return (
    <div className={`marquee-row ${direction}`}>
      <div className="marquee-track">
        {items.map((item) => (
          <figure key={`${direction}-${item.src}`}>
            <button type="button" className="marquee-open" onClick={() => onOpenPhoto(item)} aria-label={`Open photo: ${item.alt}`}>
              <img src={item.src} alt={item.alt} />
            </button>
          </figure>
        ))}
        {items.map((item) => (
          <figure key={`${direction}-dup-${item.src}`} aria-hidden="true">
            <button type="button" className="marquee-open" tabIndex={-1} onClick={() => onOpenPhoto(item)}>
              <img src={item.src} alt="" />
            </button>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function About({ onOpenPhoto }) {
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
              UAE-based
              <br />
              Indian videographer.
            </h2>
            <p className="bio">
              I’m an Indian videographer and photographer based in the UAE, with a creative background
              built across both India and the UAE. I work across all types of video and photography,
              bringing a cinematic style and close attention to light, movement and detail.
            </p>
            <p className="bio">
              Visual storytelling is what I love. I take the time to understand what you have in mind,
              and I bring that care to every project, big or small.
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
          <MarqueeRow items={marqueeLeft} direction="to-left" onOpenPhoto={onOpenPhoto} />
          <MarqueeRow items={marqueeRight} direction="to-right" onOpenPhoto={onOpenPhoto} />
        </div>
      </section>
    </section>
  );
}
