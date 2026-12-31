import { useEffect, useRef } from "react";

export default function Player({ film, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!film) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    const video = videoRef.current;
    if (video) {
      video.src = film.video;
      const play = video.play();
      if (play) play.catch(() => {});
    }

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [film, onClose]);

  if (!film) return null;

  return (
    <div
      className={`player${film.portrait ? " vertical" : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="player-box">
        <div className="player-bar">
          <span>{film.playerTitle}</span>
          <button className="player-close" type="button" onClick={onClose}>
            Close
          </button>
        </div>
        <video ref={videoRef} controls playsInline></video>
      </div>
    </div>
  );
}
