import { useState } from "react";

import SeoPage from "../components/SeoPage";
import Reveal from "../components/Reveal";

import "../styles/partecipazioni-digitali.css";
import "../styles/home.css";

const PartecipazioniDigitaliPage = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  const whatsappLink =
    "https://wa.me/393451287102?text=Ciao%2C%20vorrei%20ricevere%20informazioni%20sulle%20partecipazioni%20digitali%20di%20Nozze%20Digitali.";

  return (
    <>
      <SeoPage
        title="Partecipazioni Digitali per Matrimonio | Nozze Digitali"
        description="Partecipazioni digitali personalizzate per matrimonio con codice univoco e conferma di partecipazione online."
        canonical="https://nozzedigitali.site/partecipazioni-digitali"
        breadcrumbName="Partecipazioni digitali"
      />

      <main className="digital-invitations-page">
        <section className="digital-invitations-hero">
          <div className="container">
            <div className="digital-invitations-hero-grid">
              <div className="digital-invitations-hero-content">
                <p className="digital-invitations-eyebrow">
                  PARTECIPAZIONI DIGITALI
                </p>

                <h1>
                  Un invito personalizzato, una conferma sempre tracciabile
                </h1>

                <p className="digital-invitations-intro">
                  Realizziamo le vostre partecipazioni digitali seguendo lo
                  stile del matrimonio. Ogni invito contiene un codice univoco e
                  il link al vostro sito, attraverso il quale gli invitati
                  possono comunicare la propria presenza. Tutte le risposte
                  vengono raccolte automaticamente nella vostra area riservata.
                </p>

                <div className="digital-invitations-hero-actions">
                  <a href="#come-funziona" className="btn btn-primary-custom">
                    Come funziona
                  </a>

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

              <div className="digital-invitations-preview">
                <img
                  src="/conferma.png"
                  alt="Dettaglio della partecipazione digitale con link al sito e codice univoco per confermare la presenza"
                  className="digital-invitations-hero-image"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="come-funziona" className="digital-invitations-how">
          <div className="container">
            <Reveal>
              <div className="digital-invitations-heading">
                <p className="digital-invitations-eyebrow">COME FUNZIONA</p>
                <h2>Dalla partecipazione alla conferma</h2>
                <p>
                  Un processo semplice per voi e immediato per i vostri
                  invitati.
                </p>
              </div>
            </Reveal>

            <div className="digital-invitations-steps">
              {[
                [
                  "01",
                  "La personalizziamo",
                  "Scegliamo insieme colori, font, fotografie e testi.",
                ],
                [
                  "02",
                  "Creiamo i codici",
                  "Ogni invitato o nucleo familiare può ricevere un codice univoco.",
                ],
                [
                  "03",
                  "La condividete",
                  "La partecipazione può essere inviata comodamente tramite WhatsApp, email o altri canali digitali.",
                ],
                [
                  "04",
                  "Ricevete le risposte",
                  "Gli invitati inseriscono il codice sul sito e confermano o rifiutano la partecipazione.",
                ],
              ].map(([number, title, text], index) => (
                <Reveal key={number} delay={index * 70}>
                  <article>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="home-video-section">
          <div className="container">
            <Reveal>
              <div className="home-video-heading">
                <p className="home-section-eyebrow">CONFERME E GESTIONE INVITATI</p>
  
                <h2>Dalla conferma degli invitati alla vostra area riservata</h2>
  
                <p>
                  Scoprite come i vostri invitati possono confermare la presenza
                  utilizzando il codice personale e come potete consultare le
                  risposte e monitorare i partecipanti direttamente dalla vostra
                  area riservata.
                </p>
              </div>
            </Reveal>
  
            <Reveal delay={150}>
              <div className="home-video-wrapper">
                <div className="ratio ratio-16x9">
                  {videoLoaded ? (
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/SWaUy-rSfJc?autoplay=1"
                      title="Conferma di partecipazione e gestione degli invitati"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <button
                      type="button"
                      className="home-video-placeholder"
                      onClick={() => setVideoLoaded(true)}
                      aria-label="Riproduci il video sulla conferma di partecipazione e la gestione degli invitati"
                    >
                      <span className="home-video-play" aria-hidden="true">
                        ▶
                      </span>
  
                      <span className="home-video-placeholder-text">
                        Guarda come funzionano le conferme
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

    </>
  );
};

export default PartecipazioniDigitaliPage;
