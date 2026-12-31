import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";

const links = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#about", id: "about", label: "About" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > window.innerHeight * 0.6);

      let next = "";
      links.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) {
          next = link.id;
        }
      });
      setCurrent(next);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${solid ? " solid" : ""}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label="Abdul Razaq, home">
          <Logo />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav className={`site-nav${open ? " is-open" : ""}`} id="site-nav">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={current === link.id ? "is-current" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
