import { Link, NavLink } from "react-router-dom";
import "../styles/header.css";

const Header = () => {
  const whatsappLink =
    "https://wa.me/393451287102?text=Ciao%2C%20vorrei%20ricevere%20informazioni%20su%20Nozze%20Digitali.";

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <div className="header-brand-wrapper">
            <Link
              to="/"
              className="header-logo"
              aria-label="Nozze Digitali - Homepage"
            >
              <img
                src="/logo-nozze.webp"
                alt="Logo Nozze Digitali"
                width="52"
                height="52"
              />
            </Link>

            <Link to="/" className="header-brand">
              Nozze Digitali
            </Link>
          </div>

          <nav className="header-nav" aria-label="Navigazione principale">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/sito-matrimonio">Sito Matrimonio</NavLink>
            <NavLink to="/partecipazioni-digitali">Partecipazioni</NavLink>
            <NavLink to="/galleria">Galleria</NavLink>
            <NavLink to="/servizi-prezzi">Prezzi</NavLink>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn header-cta"
          >
            Richiedi informazioni
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
