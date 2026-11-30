import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import "../styles/home.css";

const mockups = [
  "/mockup-1.png",
  "/mockup-2.png",
  "/mockup-3.png",
  "/mockup-4.png",
];

const HomePage = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [activeMockup, setActiveMockup] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setReducedMotion(event.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (paused || hovered || reducedMotion) return undefined;

    const timer = window.setTimeout(() => {
      setActiveMockup((current) => (current + 1) % mockups.length);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [activeMockup, paused, hovered, reducedMotion]);

  const whatsappLink =
    "https://wa.me/393451287102?text=Ciao%2C%20vorrei%20ricevere%20informazioni%20su%20Nozze%20Digitali.";

  return (
    <>
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="home-hero-content">
                <p className="home-eyebrow">NOZZE DIGITALI</p>

                <h1>
                  Il vostro matrimonio, tutti gli invitati sotto controllo.
                </h1>

                <p className="home-hero-text">
                  Un sito web personalizzato per il vostro matrimonio, completo
                  di partecipazioni digitali e un'area riservata per gestire le
                  conferme, monitorare gli invitati e organizzare il vostro
                  grande giorno.
                </p>

                <div className="home-hero-actions">
                  <Link
                    to="/sito-matrimonio"
                    className="btn btn-primary-custom"
                  >
                    Scopri il vostro sito
                  </Link>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-custom"
                  >
                    Richiedi informazioni
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="hero-visual"
                role="region"
                aria-roledescription="carosello"
                aria-label="Esempi di partecipazioni digitali"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocusCapture={() => setPaused(true)}
              >
                <div className="hero-mockup-frame">
                  {mockups.map((mockup, index) => (
                    <img
                      key={mockup}
                      src={mockup}
                      alt={`Esempio ${index + 1} di partecipazione digitale su iPhone`}
                      className={`hero-mockup${activeMockup === index ? " hero-mockup-active" : ""}`}
                      aria-hidden={activeMockup !== index}
                      fetchPriority={index === 0 ? "high" : "low"}
                      decoding="async"
                    />
                  ))}
                </div>

                <div className="hero-mockup-controls">
                  {mockups.map((mockup, index) => (
                    <button
                      key={mockup}
                      type="button"
                      className="hero-mockup-dot"
                      aria-label={`Mostra partecipazione ${index + 1}`}
                      aria-current={activeMockup === index ? "true" : undefined}
                      onClick={() => {
                        setPaused(true);
                        setActiveMockup(index);
                      }}
                    />
                  ))}
                  {!reducedMotion && (
                    <button
                      type="button"
                      className="hero-mockup-toggle"
                      aria-label={
                        paused
                          ? "Avvia carosello"
                          : "Metti in pausa il carosello"
                      }
                      onClick={() => setPaused((current) => !current)}
                    >
                      <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-video-section">
        <div className="container">
          <Reveal>
            <div className="home-video-heading">
              <p className="home-section-eyebrow">COME FUNZIONA</p>

              <h2>Scoprite Nozze Digitali in pochi minuti</h2>

              <p>
                Scoprite come funziona Nozze Digitali: dalla creazione delle
                partecipazioni alla raccolta delle conferme, fino alla gestione
                degli invitati attraverso la vostra area riservata.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="home-video-wrapper">
              <div className="ratio ratio-16x9">
                {videoLoaded ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/SWaUy-rSfJc?autoplay=1"
                    title="Scopri Nozze Digitali"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <button
                    type="button"
                    className="home-video-placeholder"
                    onClick={() => setVideoLoaded(true)}
                    aria-label="Riproduci il video di presentazione di Nozze Digitali"
                  >
                    <span className="home-video-play" aria-hidden="true">
                      ▶
                    </span>

                    <span className="home-video-placeholder-text">
                      Guarda come funziona Nozze Digitali
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default HomePage;
