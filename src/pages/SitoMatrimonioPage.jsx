import SeoPage from "../components/SeoPage";
import Reveal from "../components/Reveal";

import "../styles/sito-matrimonio.css";

const SitoMatrimonioPage = () => {
  const extras = [
    [
      "Aggiornamenti",
      "Pubblicate comunicazioni e novità dedicate agli invitati.",
    ],
    [
      "Tavoli",
      "Gli invitati possono cercare il proprio nome e scoprire il tavolo assegnato.",
    ],
    [
      "Indicazioni alimentari",
      "Raccogliete allergie, intolleranze e diete particolari tramite un questionario.",
    ],
    [
      "Rullino fotografico",
      "Gli invitati possono caricare le fotografie del matrimonio in uno spazio dedicato.",
    ],
    [
      "Bomboniere",
      "Una sezione personalizzata per eventuali indicazioni relative alle bomboniere.",
    ],
  ];

  return (
    <>
      <SeoPage
        title="Sito Web per Matrimonio Personalizzato | Nozze Digitali"
        description="Un sito personalizzato per il matrimonio con informazioni su data, location, Google Maps, conferme online e servizi aggiuntivi."
        canonical="https://nozzedigitali.site/sito-matrimonio"
        breadcrumbName="Sito matrimonio"
      />

      <main className="wedding-site-page">
        <section className="wedding-site-hero">
          <div className="container">
            <Reveal>
              <div className="wedding-site-hero-content">
                <p className="wedding-site-eyebrow">SITO MATRIMONIO</p>

                <h1>Il vostro matrimonio in un unico spazio digitale</h1>

                <p className="wedding-site-intro">
                  Un sito web realizzato su misura per voi, dove gli invitati
                  possono trovare tutte le informazioni del matrimonio e
                  confermare la propria presenza, mentre voi gestite tutte le
                  risposte dalla vostra area riservata.
                </p>
              </div>
            </Reveal>

            <div className="wedding-site-information-grid">
              {[
                [
                  "Data e ora",
                  "Il giorno e gli orari del matrimonio sempre chiari e disponibili.",
                ],
                [
                  "Location",
                  "Cerimonia e ricevimento con tutte le informazioni necessarie.",
                ],
                [
                  "Google Maps",
                  "Indicazioni immediate per raggiungere facilmente la location.",
                ],
                [
                  "Stile personalizzato",
                  "Foto, colori, testi e font scelti insieme a voi.",
                ],
                [
                  "Conferme online",
                  "Gli invitati comunicano la propria presenza attraverso il codice personale.",
                ],
                [
                  "Gestionale degli sposi",
                  "Monitorate presenti, assenti e invitati in attesa di risposta, con il conteggio di adulti, ragazzi e bambini.",
                ],
              ].map(([title, text], index) => (
                <Reveal key={title} delay={index * 70}>
                  <article>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="wedding-site-extras">
          <div className="container">
            <Reveal>
              <div className="wedding-site-heading">
                <p className="wedding-site-eyebrow">AGGIUNTE POSSIBILI</p>

                <h2>Il sito può crescere in base alle vostre esigenze</h2>

                <p>
                  Le funzioni aggiuntive sono facoltative e possono essere
                  inserite solo se utili per il vostro matrimonio.
                </p>
              </div>
            </Reveal>

            <div className="wedding-site-extras-grid">
              {extras.map(([title, description], index) => (
                <Reveal key={title} delay={index * 60}>
                  <article className="wedding-site-extra-card">
                    <div>
                      <h3>{title}</h3>
                    </div>
                    <p>{description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default SitoMatrimonioPage;
