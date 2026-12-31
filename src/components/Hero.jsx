import { useEffect, useRef } from "react";

function formatTimecode(secondsSource) {
  const pad = (value) => String(value).padStart(2, "0");
  const totalFrames = Math.floor(secondsSource * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export default function Hero({ reelRef, playerOpen }) {
  const timecodeRef = useRef(null);

  useEffect(() => {
    const reel = reelRef.current;
    const timecode = timecodeRef.current;
    if (!reel || !timecode) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let frame = 0;

    const tick = (now) => {
      const secondsSource = !reel.paused ? reel.currentTime : (now - started) / 1000;
      timecode.textContent = formatTimecode(secondsSource);
      if (!reduceMotion) frame = requestAnimationFrame(tick);
    };

    if (reduceMotion) tick(started);
    else frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [reelRef]);

  useEffect(() => {
    const reel = reelRef.current;
    if (!reel) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reel.muted = true;

    if (reduceMotion) {
      reel.pause();
      reel.removeAttribute("autoplay");
      return undefined;
    }

    const playReel = () => {
      if (playerOpen || document.hidden) return;
      reel.muted = true;
      const play = reel.play();
      if (play) play.catch(() => {});
    };

    playReel();
    reel.addEventListener("loadeddata", playReel);
    reel.addEventListener("canplay", playReel);
    document.addEventListener("visibilitychange", playReel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playReel();
        else reel.pause();
      },
      { threshold: 0.2 }
    );
    observer.observe(reel);

    return () => {
      reel.removeEventListener("loadeddata", playReel);
      reel.removeEventListener("canplay", playReel);
      document.removeEventListener("visibilitychange", playReel);
      observer.disconnect();
    };
  }, [reelRef, playerOpen]);

  useEffect(() => {
    if (playerOpen) reelRef.current?.pause();
  }, [playerOpen, reelRef]);

  return (
    <section className="hero" id="home" aria-label="Showreel">
      <video
        ref={reelRef}
        poster="/assets/work/dirt-bike-still.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/assets/video/dirt-bike.mp4" type="video/mp4" />
      </video>
      <div className="guides" aria-hidden="true"></div>
      <div className="hud">
        <div className="wrap hud-inner">
          <div>
            <h1>
              Abdul<span>Razaq</span>
            </h1>
            <p className="roles">
              Photographer <b>/</b> Videographer <b>/</b> Editor
            </p>
          </div>
          <div className="meta">
            <div>IND &nbsp;·&nbsp; UAE &nbsp;·&nbsp; Stills &nbsp;·&nbsp; Motion</div>
            <div className="tc" aria-label="Running timecode">
              <i>TC</i> <span ref={timecodeRef}>00:00:00:00</span>
            </div>
            <a className="play" href="#work">
              View work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
