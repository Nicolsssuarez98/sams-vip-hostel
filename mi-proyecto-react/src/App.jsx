
import { useEffect, useState } from "react";
import "./App.css";
import AdventureSection from "./AdventureSection";


const translations = {
  es: {
    home: "Inicio",
    hotel: "El hotel",
    adventures: "Aventuras",
    packages: "Paquetes",
    circuits: "Circuitos",
    spa: "Natural Spa",
    contact: "Contacto",
    tag: "VIVE SANTANDER",
    heroTitle: "La aventura comienza aquí.",
    heroText: "Descubre San Gil y vive experiencias extraordinarias. Explora la naturaleza, siente la adrenalina y disfruta momentos inolvidables.",
    explore: "Explorar experiencias",
    hotelTitle: "Descubre Sam's VIP Hostel",
    hotelText: "Tu punto de partida para descubrir las maravillas naturales y las experiencias de aventura de Santander.",
    location: "San Gil, Santander, Colombia",
    map: "Ver ubicación",
    adventureTitle: "Experiencias de aventura",
    adventureText: "Descubre actividades diseñadas para quienes buscan emociones, naturaleza y nuevas experiencias.",
    packagesTitle: "Paquetes y combos",
    packagesText: "Combina diferentes actividades y disfruta experiencias llenas de adrenalina.",
    circuitsTitle: "Circuitos de aventura",
    circuitsText: "Supera desafíos y pon a prueba tus habilidades.",
    spaTitle: "Natural Spa",
    spaText: "El placer del descanso y la relajación.",
    viewDetails: "Ver detalles",
    close: "Cerrar",
    price: "Precio",
    duration: "Duración",
    schedule: "Horario",
    difficulty: "Nivel de dificultad",
    includes: "Incluye",
    recommendations: "Qué llevar",
    description: "Descripción",
    locationDetail: "Ubicación",
    height: "Altura",
    challenges: "Desafíos",
    age: "Edad",
    transportation: "Transporte",
    included: "Incluido",
    notIncluded: "No incluido",
    minimumPeople: "Personas mínimas",
    conditions: "Condiciones generales",
    perPerson: "Por persona",
    consultation: "Consultar actividad",
    reservationDate: "Fecha deseada",
    participants: "Cantidad de personas",
    contactTitle: "Tu próxima historia comienza en Santander.",
    contactText: "Descansa, explora y vive experiencias que recordarás para siempre. Haz de Sam's VIP Hostel tu punto de partida para descubrir San Gil y sus alrededores.",
    email: "Correo electrónico",
    pending: "Pendiente de confirmar",
    footer: "Todos los derechos reservados."
  },
  en: {
    home: "Home",
    hotel: "The hostel",
    adventures: "Adventures",
    packages: "Packages",
    circuits: "Circuits",
    spa: "Natural Spa",
    contact: "Contact",
    tag: "EXPERIENCE SANTANDER",
    heroTitle: "Your adventure starts here.",
    heroText: "Discover San Gil and enjoy extraordinary experiences. Explore nature, feel the adrenaline and create unforgettable memories.",
    explore: "Explore experiences",
    hotelTitle: "Discover Sam's VIP Hostel",
    hotelText: "Your starting point to discover the natural wonders and adventure experiences of Santander.",
    location: "San Gil, Santander, Colombia",
    map: "View location",
    adventureTitle: "Adventure experiences",
    adventureText: "Discover activities designed for those seeking excitement, nature and new experiences.",
    packagesTitle: "Packages and combos",
    packagesText: "Combine different activities and enjoy exciting adventures.",
    circuitsTitle: "Adventure circuits",
    circuitsText: "Take on challenges and test your skills.",
    spaTitle: "Natural Spa",
    spaText: "The pleasure of rest and relaxation.",
    viewDetails: "View details",
    close: "Close",
    price: "Price",
    duration: "Duration",
    schedule: "Schedule",
    difficulty: "Difficulty level",
    includes: "Includes",
    recommendations: "What to bring",
    description: "Description",
    locationDetail: "Location",
    height: "Height",
    challenges: "Challenges",
    age: "Age",
    transportation: "Transportation",
    included: "Included",
    notIncluded: "Not included",
    minimumPeople: "Minimum participants",
    conditions: "General conditions",
    perPerson: "Per person",
    consultation: "Ask about this activity",
    reservationDate: "Preferred date",
    participants: "Number of people",
    contactTitle: "Your next story begins in Santander.",
    contactText: "Relax, explore and enjoy experiences you will remember forever. Make Sam's VIP Hostel your starting point for discovering San Gil and its surroundings.",
    email: "Email",
    pending: "To be confirmed",
    footer: "All rights reserved."
  }
};

function App() {
  const [language, setLanguage] = useState("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("inicio");
  const [isScrolled, setIsScrolled] = useState(false);


  useEffect(() => {
    // El punto sigue la sección que ocupa la zona superior visible,
    // justo debajo del menú fijo.
    const sectionIds = ["aventuras", "compara-vistazo", "explora-cuenta", "como-reservar"];

    const updateActiveNav = () => {
      const activationLine = (document.querySelector(".navbar")?.getBoundingClientRect().bottom || 82) + 24;
      const pageAtTop = window.scrollY < 60;

      if (pageAtTop) {
        setActiveNav("aventuras");
        return;
      }

      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((element) => ({
          id: element.id,
          top: element.getBoundingClientRect().top,
          bottom: element.getBoundingClientRect().bottom
        }))
        .sort((a, b) => a.top - b.top);

      // Prioriza la sección que contiene la línea de referencia.
      const sectionAtLine = sections.find(
        (section) => section.top <= activationLine && section.bottom > activationLine
      );

      if (sectionAtLine) {
        setActiveNav(sectionAtLine.id);
        return;
      }

      // Si la línea cae entre dos secciones, conserva la última que ya comenzó.
      const previousSection = [...sections]
        .reverse()
        .find((section) => section.top <= activationLine);

      if (previousSection) {
        setActiveNav(previousSection.id);
      } else {
        setActiveNav(sections[0]?.id || "inicio");
      }
    };

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    window.addEventListener("resize", updateActiveNav);
    window.addEventListener("hashchange", updateActiveNav);

    return () => {
      window.removeEventListener("scroll", updateActiveNav);
      window.removeEventListener("resize", updateActiveNav);
      window.removeEventListener("hashchange", updateActiveNav);
    };
  }, []);


  useEffect(() => {
    const updateHeaderOnScroll = () => {
      setIsScrolled(window.scrollY > 35);
    };

    updateHeaderOnScroll();
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeaderOnScroll);
    };
  }, []);

  const t = translations[language];

  const mapUrl =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    "Sam's VIP Hostel, Carrera 10 #12-33, San Gil, Santander, Colombia"
  );

const mapEmbedUrl =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(
    "Sam's VIP Hostel, Carrera 10 #12-33, San Gil, Santander, Colombia"
  ) +
  "&t=&z=17&ie=UTF8&iwloc=&output=embed";

  const hotelWhatsApp = "https://wa.me/573102497400?text=" +
    encodeURIComponent(
      language === "es"
        ? "Hola, quisiera recibir información sobre Sam's VIP Hostel y sus experiencias en San Gil."
        : "Hello, I would like information about Sam's VIP Hostel and its experiences in San Gil."
    );

  return (
    <div className="website">

      <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <a
          href="#inicio"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">S</span>
          <span>
            <strong>SAM'S VIP</strong>
            <small>HOSTEL</small>
          </span>
        </a>

        <nav
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          <a href="#aventuras" className={activeNav === "aventuras" ? "nav-active" : ""} onClick={() => { setActiveNav("aventuras"); setMenuOpen(false); }}>{language === "es" ? "Aventura" : "Adventure"}</a>
          <a href="#compara-vistazo" className={activeNav === "compara-vistazo" ? "nav-active" : ""} onClick={() => { setActiveNav("compara-vistazo"); setMenuOpen(false); }}>{language === "es" ? "Compara de un vistazo" : "Compare at a glance"}</a>
          <a href="#explora-cuenta" className={activeNav === "explora-cuenta" ? "nav-active" : ""} onClick={() => { setActiveNav("explora-cuenta"); setMenuOpen(false); }}>{language === "es" ? "Explora por tu cuenta" : "Explore on your own"}</a>
          <a href="#como-reservar" className={activeNav === "como-reservar" ? "nav-active" : ""} onClick={() => { setActiveNav("como-reservar"); setMenuOpen(false); }}>{language === "es" ? "Cómo reservar" : "How to book"}</a>
        </nav>

        <div className="navbar-actions">
          <button
            className="language-button"
            onClick={() => {
              setLanguage(language === "es" ? "en" : "es");
              setMenuOpen(false);
            }}
            aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}
          >
            <span className={language === "es" ? "language-active" : ""}>ES</span>
            <span className={language === "en" ? "language-active" : ""}>EN</span>
          </button>

          <a
            className="availability-button"
            href={hotelWhatsApp}
            target="_blank"
            rel="noreferrer"
          >
            {language === "es" ? "Consultar disponibilidad" : "Check availability"}
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen
              ? (language === "es" ? "Cerrar menú" : "Close menu")
              : (language === "es" ? "Abrir menú" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main id="inicio">
        <AdventureSection language={language} />


      </main>


      <footer className="site-footer" id="footer">
        <div className="footer-top">
          <div className="footer-wordmark footer-map-wrap" aria-label="Ubicación de Sam's VIP Hostel en San Gil">
            <iframe
              className="footer-map"
              src={mapEmbedUrl}
              title="Ubicación de Sam's VIP Hostel en San Gil"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="footer-slogan">
            {language === "es"
              ? <>VIVE LA AVENTURA<br />ALLÁ AFUERA. VUELVE<br />A CASA AQUÍ ARRIBA.</>
              : <>LIVE THE ADVENTURE<br />OUT THERE. COME BACK<br />HOME UP HERE.</>}
          </p>
        </div>

        <div className="footer-divider" />

        <div className="footer-columns">
          <section className="footer-column footer-address">
            <h3>{language === "es" ? "DIRECCIÓN" : "ADDRESS"}</h3>
            <p><strong>Sam'S VIP Hostel San Gil</strong></p>
            <p>Carrera 10 #12-33</p>
            <p>{language === "es"
              ? "Último piso, edificio del BBVA, frente al Parque La Libertad"
              : "Top floor, BBVA building, opposite La Libertad Park"}</p>
            <p>San Gil, Santander, Colombia</p>
            <a className="footer-map-link" href={mapUrl} target="_blank" rel="noreferrer">
              {language === "es" ? "Abrir en Google Maps" : "Open in Google Maps"} ↗
            </a>
          </section>

          <section className="footer-column footer-contact">
            <h3>{language === "es" ? "CONTACTO" : "CONTACT"}</h3>
            <a href={hotelWhatsApp} target="_blank" rel="noreferrer">
              <span className="footer-contact-icon">◉</span> WhatsApp +57 310 249 7400
            </a>
            <a href="tel:+573102497400">
              <span className="footer-contact-icon">⌕</span> +57 310 249 7400
            </a>
            <a href="mailto:samshostel@gmail.com">
              <span className="footer-contact-icon">✉</span> samshostel@gmail.com
            </a>
            <a href="https://www.instagram.com/sams_vip_hostel_sangil/" target="_blank" rel="noreferrer">
              <span className="footer-contact-icon">◎</span> @sams_vip_hostel_sangil
            </a>
          </section>

          
        </div>

        <div className="footer-bottom">
          <p>
            {language === "es"
              ? "REGISTRO NACIONAL DE TURISMO (RNT): 20643"
              : "NATIONAL TOURISM REGISTRY (RNT): 20643"}
            <span> · © 2026 SAM'S VIP HOSTEL</span>
          </p>
          <button
            className="footer-language-button"
            onClick={() => setLanguage(language === "es" ? "en" : "es")}
            aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}
          >
            <span className={language === "es" ? "active" : ""}>ES</span>
            <span className={language === "en" ? "active" : ""}>EN</span>
          </button>
        </div>
      </footer>

      </div>
  );
}

export default App;
