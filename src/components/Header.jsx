import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../styles/header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const whatsappLink =
    "https://wa.me/393451287102?text=Ciao%2C%20vorrei%20ricevere%20informazioni%20su%20Nozze%20Digitali.";

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner" onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMenu();
            event.currentTarget.querySelector(".header-menu-toggle")?.focus();
          }
        }}>
          <div className="header-brand-wrapper">
            <Link
              to="/"
              className="header-logo"
              onClick={closeMenu}
              aria-label="Nozze Digitali - Homepage"
            >
              <img
                src="/logo-nozze.webp"
                alt="Logo Nozze Digitali"
                width="52"
                height="52"
              />
            </Link>

            <Link to="/" className="header-brand" onClick={closeMenu}>
              Nozze Digitali
            </Link>
          </div>

          <button
            type="button"
            className={`header-menu-toggle${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={menuOpen}
            aria-controls="header-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav
            id="header-navigation"
            className={`header-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Navigazione principale"
          >
            <NavLink onClick={closeMenu} to="/" end>Home</NavLink>
            <NavLink onClick={closeMenu} to="/sito-matrimonio">Sito Matrimonio</NavLink>
            <NavLink onClick={closeMenu} to="/partecipazioni-digitali">Partecipazioni</NavLink>
            <NavLink onClick={closeMenu} to="/galleria">Galleria</NavLink>
            <NavLink onClick={closeMenu} to="/servizi-prezzi">Prezzi</NavLink>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn header-mobile-cta"
              onClick={closeMenu}
            >
              Richiedi informazioni
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn header-cta"
            onClick={closeMenu}
          >
            Richiedi informazioni
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
