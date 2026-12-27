const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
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

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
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

document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});
