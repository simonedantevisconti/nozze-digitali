import { useEffect, useRef, useState } from "react";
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
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const touchStart = useRef(null);
  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? partecipazioni[activeIndex] : null;

  const navigate = (direction) => {
    setActiveIndex((index) =>
      index === null ? null : Math.max(0, Math.min(partecipazioni.length - 1, index + direction))
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen]);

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
            {partecipazioni.map((item, index) => (
              <article className="gallery-card" key={item.id}>
                <button
                  type="button"
                  className="gallery-card-image"
                  aria-label={`Ingrandisci ${item.title}`}
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setActiveIndex(index);
                  }}
                >
                  <img
                    src={item.image}
                    alt={`Partecipazione digitale - ${item.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                </button>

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

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="Galleria partecipazioni a tutto schermo"
        onCancel={(event) => {
          event.preventDefault();
          setActiveIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            navigate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {activeItem && (
          <div className="gallery-lightbox-layout">
            <div className="gallery-lightbox-header">
              <span aria-live="polite">{activeIndex + 1} / {partecipazioni.length}</span>
              <button type="button" className="gallery-lightbox-control gallery-lightbox-close"
                aria-label="Chiudi galleria" onClick={() => setActiveIndex(null)}>×</button>
            </div>
            <div className="gallery-lightbox-stage"
              onTouchStart={(event) => {
                const touch = event.touches[0];
                touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchCancel={() => { touchStart.current = null; }}
              onTouchEnd={(event) => {
                const start = touchStart.current;
                touchStart.current = null;
                if (!start) return;
                const touch = event.changedTouches[0];
                const dx = touch.clientX - start.x;
                const dy = touch.clientY - start.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) navigate(dx < 0 ? 1 : -1);
              }}
            >
              <button type="button" className="gallery-lightbox-control gallery-lightbox-prev"
                aria-label="Immagine precedente" disabled={activeIndex === 0} onClick={() => navigate(-1)}>‹</button>
              <img src={activeItem.image} alt={`Partecipazione digitale - ${activeItem.title}`} draggable={false} />
              <button type="button" className="gallery-lightbox-control gallery-lightbox-next"
                aria-label="Immagine successiva" disabled={activeIndex === partecipazioni.length - 1} onClick={() => navigate(1)}>›</button>
            </div>
            <div className="gallery-lightbox-caption" aria-live="polite">
              <strong>{activeItem.title}</strong>
              <span>{activeItem.category}</span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};

export default GalleriaPage;
