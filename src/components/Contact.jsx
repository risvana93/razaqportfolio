import { useEffect, useRef, useState } from "react";
import { cvPath } from "../data.js";

function CopyButton({ value, sourceRef }) {
  const [label, setLabel] = useState("Copy");

  const reset = (next) => {
    setLabel(next);
    window.setTimeout(() => setLabel("Copy"), 1400);
  };

  return (
    <button
      className="copy"
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          reset("Copied");
        } catch {
          const valueNode = sourceRef.current;
          if (!valueNode) {
            reset("Copy");
            return;
          }
          const range = document.createRange();
          range.selectNodeContents(valueNode);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          reset("Selected");
        }
      }}
    >
      {label}
    </button>
  );
}

export default function Contact() {
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const [cvReady, setCvReady] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(cvPath, { method: "HEAD" })
      .then((response) => {
        if (active) setCvReady(response.ok);
      })
      .catch(() => {
        if (active) setCvReady(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>
          Let’s make
          <br />
          the next frame.
        </h2>
        <div className="contact-list">
          <div className="row">
            <span className="k">Email</span>
            <span>
              <a className="v" href="mailto:razaqprts@gmail.com" ref={emailRef}>
                razaqprts@gmail.com
              </a>
              <CopyButton value="razaqprts@gmail.com" sourceRef={emailRef} />
            </span>
          </div>
          <div className="row">
            <span className="k">Phone</span>
            <span>
              <a className="v" href="tel:+971568593143" ref={phoneRef}>
                +971 56 8593 143
              </a>
              <CopyButton value="+971 56 8593 143" sourceRef={phoneRef} />
            </span>
          </div>
          <div className="row">
            <span className="k">CV</span>
            <span>
              <a
                className="v"
                href={cvPath}
                download="Abdul-Razaq-CV.pdf"
                onClick={(event) => {
                  if (cvReady) return;
                  event.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Download CV
              </a>
            </span>
          </div>
        </div>
        {!cvReady && <p className="cv-status">CV coming soon.</p>}
        <p className="contact-note">Based in India & UAE · Available for fashion, food, product, film, and editing.</p>
      </div>
    </section>
  );
}
