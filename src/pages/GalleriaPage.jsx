import SeoPage from "../components/SeoPage";
import "../styles/galleria.css";

const partecipazioni = [
  {
    id: 1,
    title: "Primavera",
    category: "Floreale moderno",
    image: "/partecipazione-1.png",
  },
  {
    id: 2,
    title: "Eleganza d'altri tempi",
    category: "Vintage",
    image: "/partecipazione-2.png",
  },
  {
    id: 3,
    title: "Armonia in blu",
    category: "Moderno",
    image: "/partecipazione-3.png",
  },
  {
    id: 4,
    title: "Romanticismo botanico",
    category: "Floreale romantico",
    image: "/partecipazione-4.png",
  },
  {
    id: 5,
    title: "Dimora italiana",
    category: "Country Chic",
    image: "/partecipazione-5.png",
  },
  {
    id: 6,
    title: "Essenziale",
    category: "Minimal",
    image: "/partecipazione-6.png",
  },
  {
    id: 7,
    title: "Profumo di limoni",
    category: "Mediterraneo",
    image: "/partecipazione-7.png",
  },
  {
    id: 8,
    title: "Pop & Retro",
    category: "Anni ’70",
    image: "/partecipazione-8.png",
  },
  {
    id: 9,
    title: "Passione bordeaux",
    category: "Bordeaux",
    image: "/partecipazione-9.png",
  },
  {
    id: 10,
    title: "Sakura",
    category: "Ispirazione giapponese",
    image: "/partecipazione-10.png",
  },
  {
    id: 11,
    title: "Wedding Newspaper",
    category: "Editoriale",
    image: "/partecipazione-11.png",
  },
  {
    id: 12,
    title: "Notte stellata",
    category: "Celestiale",
    image: "/partecipazione-12.png",
  },
];

const GalleriaPage = () => {
  return (
    <>
      <SeoPage
        title="Galleria Partecipazioni Digitali | Nozze Digitali"
        description="Scoprite la nostra collezione di partecipazioni digitali personalizzabili per matrimonio."
        canonical="https://nozzedigitali.site/galleria"
        breadcrumbName="Galleria"
      />

      <section className="gallery-section">
        <div className="container">
          <div className="gallery-heading">
            <p className="gallery-eyebrow">
              GALLERIA DELLE PARTECIPAZIONI
            </p>

            <h1>Ogni matrimonio ha il suo stile.</h1>

            <p className="gallery-subtitle">
              Lasciatevi ispirare dalla nostra collezione di
              partecipazioni digitali. Ogni design è
              completamente personalizzabile, dai colori alle
              illustrazioni, per raccontare la vostra storia.
            </p>
          </div>

          <div className="gallery-grid">
            {partecipazioni.map((item) => (
              <article className="gallery-card" key={item.id}>
                <div className="gallery-card-image">
                  <img
                    src={item.image}
                    alt={`Partecipazione digitale - ${item.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="gallery-card-content">
                  <span className="gallery-category">
                    {item.category}
                  </span>

                  <h2>{item.title}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default GalleriaPage;
