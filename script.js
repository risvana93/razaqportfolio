const header = document.querySelector(".nav");
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const player = document.querySelector("#player");
const playerVideo = document.querySelector("#player-video");
const playerTitle = document.querySelector("#player-title");
const year = document.querySelector("#year");
const reel = document.querySelector("#reel");
const timecode = document.querySelector("#tc");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("solid", window.scrollY > window.innerHeight * 0.6);

  const sections = ["work", "about", "contact"];
  let current = "";
  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) {
      current = id;
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("is-current", link.getAttribute("href") === `#${current}`);
  });
});

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filters button").forEach((other) => {
      other.setAttribute("aria-pressed", String(other === button));
    });
    document.querySelectorAll("[data-cat]").forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.cat !== filter;
      const preview = item.querySelector("video.pv");
      if (preview && item.hidden) {
        preview.pause();
        preview.classList.remove("on");
      }
    });
  });
});

document.querySelectorAll(".gallery img, .stack img").forEach((image) => {
  image.addEventListener("click", () => {
    lightbox.hidden = false;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

lightbox.addEventListener("click", (event) => {
  if (event.target !== lightboxImage) closeLightbox();
});

function closePlayer() {
  player.hidden = true;
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
  document.body.style.overflow = "";
}

document.querySelectorAll(".card[data-video]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll("video.pv").forEach((preview) => {
      preview.pause();
      preview.classList.remove("on");
    });
    if (reel) reel.pause();
    playerTitle.textContent = card.dataset.title;
    playerVideo.src = card.dataset.video;
    player.hidden = false;
    document.body.style.overflow = "hidden";
    const play = playerVideo.play();
    if (play) play.catch(() => {});
  });
});

player.querySelector(".player-close").addEventListener("click", closePlayer);
player.addEventListener("click", (event) => {
  if (event.target === player) closePlayer();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!lightbox.hidden) closeLightbox();
  if (!player.hidden) closePlayer();
});

if (!reduceMotion && "IntersectionObserver" in window) {
  const previewObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const preview = entry.target.querySelector("video.pv");
        if (!preview || entry.target.hidden || !player.hidden) return;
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
  document.querySelectorAll(".card[data-video]").forEach((card) => previewObserver.observe(card));
}

document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const reset = (label) => {
      button.textContent = label;
      setTimeout(() => {
        button.textContent = "Copy";
      }, 1400);
    };
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      reset("Copied");
    } catch {
      const value = button.previousElementSibling;
      if (!value) {
        reset("Copy");
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(value);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      reset("Selected");
    }
  });
});

const cvPath = "assets/cv/abdul-razaq-cv.pdf";
const cvLinks = document.querySelectorAll("[data-cv]");
const cvStatus = document.querySelector(".cv-status");

async function cvIsReady() {
  try {
    const response = await fetch(cvPath, { method: "HEAD" });
    return response.ok;
  } catch {
    return false;
  }
}

cvIsReady().then((ready) => {
  if (ready) return;

  if (cvStatus) cvStatus.hidden = false;

  cvLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });
});

function playReel() {
  if (!reel || reduceMotion || reel.hidden) return;
  reel.muted = true;
  const play = reel.play();
  if (play) play.catch(() => {});
}

if (reel) {
  reel.muted = true;
  if (reduceMotion) {
    reel.pause();
    reel.removeAttribute("autoplay");
  } else {
    playReel();
    ["loadeddata", "canplay"].forEach((eventName) => reel.addEventListener(eventName, playReel));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) playReel();
    });
    const reelObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playReel();
        else reel.pause();
      },
      { threshold: 0.2 }
    );
    reelObserver.observe(reel);
  }
}

if (timecode) {
  const started = performance.now();
  const pad = (value) => String(value).padStart(2, "0");
  const tick = (now) => {
    const secondsSource = reel && !reel.paused ? reel.currentTime : (now - started) / 1000;
    const totalFrames = Math.floor(secondsSource * 24);
    const frames = totalFrames % 24;
    const totalSeconds = Math.floor(totalFrames / 24);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const hours = Math.floor(totalSeconds / 3600);
    timecode.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
    if (!reduceMotion) requestAnimationFrame(tick);
  };
  if (reduceMotion) tick(started);
  else requestAnimationFrame(tick);
}

if (!reduceMotion) {
  const cards = [...document.querySelectorAll(".index-gallery .card")];
  let ticking = false;
  const focusCards = () => {
    ticking = false;
    const vh = window.innerHeight;
    const small = window.innerWidth <= 860;
    cards.forEach((card) => {
      if (card.hidden) return;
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
  window.addEventListener("scroll", requestFocus, { passive: true });
  window.addEventListener("resize", requestFocus);
  document.querySelectorAll(".filters button").forEach((button) => {
    button.addEventListener("click", () => setTimeout(requestFocus, 30));
  });
  requestFocus();
}

document.querySelectorAll("video").forEach((video) => {
  if (video === reel || video.classList.contains("pv")) return;
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});
