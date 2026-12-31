import { useCallback, useRef, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Player from "./components/Player.jsx";
import Work from "./components/Work.jsx";

export default function App() {
  const reelRef = useRef(null);
  const [film, setFilm] = useState(null);
  const closePlayer = useCallback(() => setFilm(null), []);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero reelRef={reelRef} playerOpen={Boolean(film)} />
        <Work playerOpen={Boolean(film)} onOpen={setFilm} />
        <About />
        <Contact />
      </main>
      <Footer />
      <Player film={film} onClose={closePlayer} />
    </>
  );
}
