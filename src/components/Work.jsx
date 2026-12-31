import { useEffect, useRef } from "react";
import { films, photos } from "../data.js";

export default function Work({ playerOpen, onOpen, onOpenPhoto }) {
  const galleryRef = useRef(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...gallery.querySelectorAll(".card")];

    let previewObserver;
    if (!reduceMotion && "IntersectionObserver" in window) {
      previewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const preview = entry.target.querySelector("video.pv");
            if (!preview || playerOpen) return;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              preview.preload = "auto";
              const play = preview.play();
              if (play) play.then(() => preview.classList.add("on"), () => {});
            } else {
              preview.pause();
              preview.classList.remove("on");
            }
          });
        },
        { threshold: [0, 0.5] }
      );
      cards.forEach((card) => previewObserver.observe(card));
    }

    if (playerOpen) {
      cards.forEach((card) => {
        const preview = card.querySelector("video.pv");
        preview?.pause();
        preview?.classList.remove("on");
      });
    }

    let ticking = false;
    const focusCards = () => {
      ticking = false;
      if (reduceMotion) return;
      const vh = window.innerHeight;
      const small = window.innerWidth <= 860;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) return;
        const distance = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / (vh * 0.75)));
        const amount = Math.abs(distance);
        const ease = amount * amount * (3 - 2 * amount);
        card.style.setProperty("--s", (small ? 1 - 0.08 * ease : 1.14 - 0.36 * ease).toFixed(4));
        card.style.setProperty("--o", (1 - 0.55 * ease).toFixed(4));
        card.querySelector(".thumb").style.setProperty("--py", `${(distance * -6).toFixed(2)}%`);
      });
    };
    const requestFocus = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(focusCards);
    };

    if (!reduceMotion) {
      window.addEventListener("scroll", requestFocus, { passive: true });
      window.addEventListener("resize", requestFocus);
      requestFocus();
    }

    return () => {
      previewObserver?.disconnect();
      window.removeEventListener("scroll", requestFocus);
      window.removeEventListener("resize", requestFocus);
    };
  }, [playerOpen]);

  return (
    <section className="work" id="work">
      <div className="wrap work-head">
        <div>
          <p className="eyebrow">Work</p>
          <h2>
            Selected
            <br />
            frames.
          </h2>
        </div>
      </div>

      <div className="index-gallery" ref={galleryRef}>
        {films.map((film) => (
          <a
            key={film.id}
            className={`card${film.portrait ? " vertical" : ""}`}
            href={film.video}
            onClick={(event) => {
              event.preventDefault();
              onOpen(film);
            }}
          >
            <div className="thumb">
              <img src={film.still} alt={film.alt} />
              <video className="pv" muted loop playsInline preload="none" aria-hidden="true">
                <source src={film.video} type="video/mp4" />
              </video>
            </div>
            <div className="cap">
              <div className="who">
                <span className="a">{film.number} / Film</span>
                <span className="t">{film.title}</span>
              </div>
              <span className="c">{film.category}</span>
            </div>
          </a>
        ))}
        {photos.map((photo) => (
          <a
            key={photo.id}
            className="card photo"
            href={photo.src}
            onClick={(event) => {
              event.preventDefault();
              onOpenPhoto(photo);
            }}
          >
            <div className="thumb">
              <img src={photo.src} alt={photo.alt} />
            </div>
            <div className="cap">
              <div className="who">
                <span className="a">{photo.number} / Photo</span>
                <span className="t">{photo.title}</span>
              </div>
              <span className="c">{photo.category}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
