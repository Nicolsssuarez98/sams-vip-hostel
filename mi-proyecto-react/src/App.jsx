
import { useState } from "react";
import "./App.css";

import { activities } from "./data/activities";
import { adventurePackages } from "./data/packages";
import { circuits } from "./data/circuits";
import { wellnessServices, wellnessInfo } from "./data/wellness";
import { circuitConditions } from "./data/circuits";

const images = {
  activities: {
    "rafting-rio-suarez": "/images/activities/rafting-suarez.jpg",
    "parapente-canon-del-chicamocha": "/images/activities/paragliding.jpg",
    "river-tubing-rio-fonce": "/images/activities/river-tubing.jpg",
    "bungee-jumping-penon-guane": "/images/activities/bungee.jpg",
    "rafting-rio-fonce": "/images/activities/rafting-fonce.jpg",
    "tour-las-gachas": "/images/activities/las-gachas.jpg",
    "tour-cueva-de-la-vaca": "/images/activities/cueva-vaca.jpg"
  },
  packages: {
    1: "/images/packages/adventure-combo.jpg",
    2: "/images/packages/adventure-combo.jpg",
    3: "/images/packages/adventure-combo.jpg",
    4: "/images/packages/adventure-combo.jpg",
    5: "/images/packages/adventure-combo.jpg"
  },
  circuits: {
    "circuit-yellow": "/images/circuits/yellow.jpg",
    "circuit-blue": "/images/circuits/blue.jpg",
    "circuit-green": "/images/circuits/green.jpg",
    "childrens-circuit": "/images/circuits/children.jpg"
  },
  spa: {
    "comprehensive-massage": "/images/spa/massage.jpg",
    "facial-mask": "/images/spa/facial.jpg",
    "capillary-treatment": "/images/spa/hair-treatment.jpg"
  }
};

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
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [participants, setParticipants] = useState("1");

  const t = translations[language];

  const getText = (value) => {
    if (!value) return null;
    if (typeof value === "string") return value;
    return value[language] || value.es || null;
  };

  const getList = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    return value[language] || value.es || [];
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(price);

  const openDetails = (type, item) => {
    setSelected({ type, item });
    setPreferredDate("");
    setParticipants("1");
    document.body.style.overflow = "hidden";
  };

  const closeDetails = () => {
    setSelected(null);
    document.body.style.overflow = "";
  };

  const getImage = (type, item) => {
    if (type === "activities") return images.activities[item.slug];
    if (type === "packages") return images.packages[item.id];
    if (type === "circuits") return images.circuits[item.slug];
    return images.spa[item.slug];
  };

  const getContact = (type, item) => {
    // Si una actividad tiene un contacto propio registrado, se conserva.
    // En los demás casos, la consulta llega al WhatsApp principal del hotel.
    if (item.contact) return item.contact;
    if (type === "circuits") return circuitConditions.contact;
    if (type === "spa") return wellnessInfo.contact;
    return "3102497400";
  };

  const whatsappLink = (number, type, item, date, people) => {
    if (!number || !item || !date || !people) return null;

    const digits = String(number).replace(/\D/g, "");
    const phone = digits.startsWith("57") ? digits : `57${digits}`;
    const name = getText(item.name) || (language === "es" ? "una experiencia" : "an experience");
    const price = typeof item.price === "number" ? formatPrice(item.price) : null;
    const duration = getText(item.duration);
    const category = {
      activities: language === "es" ? "actividad de aventura" : "adventure activity",
      packages: language === "es" ? "paquete de aventura" : "adventure package",
      circuits: language === "es" ? "circuito de aventura" : "adventure circuit",
      spa: language === "es" ? "servicio de Natural Spa" : "Natural Spa service"
    }[type];

    const message = language === "es"
      ? [
          "Hola, Sam's VIP Hostel. Quisiera consultar disponibilidad y reservar:",
          `• Tipo: ${category}`,
          `• Experiencia: ${name}`,
          price ? `• Precio publicado: ${price}${item.priceType === "perPerson" ? " por persona" : ""}` : null,
          duration ? `• Duración: ${duration}` : null,
          `• Fecha deseada: ${date}`,
          `• Cantidad de personas: ${people}`,
          "Quedo atento(a) a la confirmación y a los detalles para realizar la reserva."
        ].filter(Boolean).join("\n")
      : [
          "Hello, Sam's VIP Hostel. I would like to check availability and make a reservation:",
          `• Type: ${category}`,
          `• Experience: ${name}`,
          price ? `• Listed price: ${price}${item.priceType === "perPerson" ? " per person" : ""}` : null,
          duration ? `• Duration: ${duration}` : null,
          `• Preferred date: ${date}`,
          `• Number of people: ${people}`,
          "I look forward to your confirmation and booking details."
        ].filter(Boolean).join("\n");

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const handleReservationSubmit = (event, number, type, item) => {
    event.preventDefault();
    const link = whatsappLink(number, type, item, preferredDate, participants);
    if (link) window.open(link, "_blank", "noopener,noreferrer");
  };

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

  const renderList = (title, items) => {
    const list = getList(items);
    if (!list.length) return null;

    return (
      <div className="modal-information">
        <h4>{title}</h4>
        <ul>
          {list.map((entry, index) => (
            <li key={index}>{entry}</li>
          ))}
        </ul>
      </div>
    );
  };

  const renderField = (title, value) => {
    const content = getText(value);
    if (!content) return null;

    return (
      <div className="modal-field">
        <strong>{title}</strong>
        <span>{content}</span>
      </div>
    );
  };

  const renderDetails = () => {
    if (!selected) return null;

    const { type, item } = selected;
    const image = getImage(type, item);
    const contact = getContact(type, item);
    const canSendReservation = Boolean(preferredDate && Number(participants) >= 1);

    return (
      <div
        className="modal-overlay"
        onClick={closeDetails}
        role="presentation"
      >
        <article
          className="detail-modal"
          role="dialog"
          aria-modal="true"
          aria-label={getText(item.name)}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={closeDetails}
            aria-label={t.close}
          >
            ×
          </button>

          <div className="modal-image">
            <img
              src={image}
              alt={getText(item.name)}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="modal-body">
            <span className="eyebrow">
              {type === "activities" ? t.adventures :
               type === "packages" ? t.packages :
               type === "circuits" ? t.circuits : t.spa}
            </span>

            <h2>{getText(item.name)}</h2>

            <div className="modal-price">
              {formatPrice(item.price)}
              {item.priceType === "perPerson" && (
                <small>{t.perPerson}</small>
              )}
            </div>

            {renderField(t.description, item.description)}
            {renderField(t.duration, item.duration)}
            {renderField(t.schedule, item.schedule)}
            {renderField(t.difficulty, item.difficulty)}
            {renderField(t.height, item.height)}
            {renderField(t.locationDetail, item.location)}
            {renderField(t.age, item.age)}

            {type === "circuits" && (
              <>
                {item.challengeCount != null && (
                  <div className="modal-field">
                    <strong>{t.challenges}</strong>
                    <span>{item.challengeCount}</span>
                  </div>
                )}

                {renderField(
                  t.transportation,
                  item.transportationIncluded
                    ? t.included
                    : t.notIncluded
                )}

                {renderField(
                  t.minimumPeople,
                  circuitConditions.minimumPeople
                )}
              </>
            )}

            {renderList(t.includes, item.includes)}
            {renderList(t.recommendations, item.recommendations)}
            {renderList(t.challenges, item.challenges)}
            {renderList(t.includes, item.activities)}
            {renderList(t.includes, item.benefits)}

            {type === "circuits" &&
              getText(circuitConditions.extraTimeConditions) && (
                <div className="modal-information">
                  <h4>{t.conditions}</h4>
                  <p>{getText(circuitConditions.extraTimeConditions)}</p>
                </div>
              )}

            {item.transportation && (
              <div className="modal-information">
                <h4>{t.transportation}</h4>
                <p>{getText(item.transportation)}</p>
              </div>
            )}

            {contact && (
              <form
                className="reservation-form"
                onSubmit={(event) =>
                  handleReservationSubmit(event, contact, type, item)
                }
              >
                <div className="reservation-fields">
                  <label className="reservation-field">
                    <span>{t.reservationDate}</span>
                    <input
                      type="date"
                      value={preferredDate}
                      min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                        .toISOString()
                        .slice(0, 10)}
                      onChange={(event) => setPreferredDate(event.target.value)}
                      required
                    />
                  </label>

                  <label className="reservation-field">
                    <span>{t.participants}</span>
                    <input
                      type="number"
                      min="1"
                      max="99"
                      step="1"
                      value={participants}
                      onChange={(event) => setParticipants(event.target.value)}
                      required
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="whatsapp-button modal-whatsapp"
                  disabled={!canSendReservation}
                >
                  {t.consultation} ↗
                </button>
              </form>
            )}
          </div>
        </article>
      </div>
    );
  };

  const renderCards = (items, type) => (
    <div className="visual-catalog">
      {items.map((item) => {
        const image = getImage(type, item);

        return (
          <button
            className="visual-card"
            key={item.id}
            onClick={() => openDetails(type, item)}
            aria-label={`${t.viewDetails}: ${getText(item.name)}`}
          >
            <div className="visual-card-image">
              <img
                src={image}
                alt={getText(item.name)}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span className="visual-card-arrow">↗</span>
            </div>

            <div className="visual-card-info">
              <h3>{getText(item.name)}</h3>
              <div className="visual-card-bottom">
                <strong>{formatPrice(item.price)}</strong>
                <span>{t.viewDetails} →</span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="website">

      <header className="navbar">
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
          <a href="#inicio" onClick={() => setMenuOpen(false)}>{t.home}</a>
          <a href="#hotel" onClick={() => setMenuOpen(false)}>{t.hotel}</a>
          <a href="#aventuras" onClick={() => setMenuOpen(false)}>{t.adventures}</a>
          <a href="#paquetes" onClick={() => setMenuOpen(false)}>{t.packages}</a>
          <a href="#circuitos" onClick={() => setMenuOpen(false)}>{t.circuits}</a>
          <a href="#spa" onClick={() => setMenuOpen(false)}>{t.spa}</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>{t.contact}</a>
        </nav>

        <div className="navbar-actions">
          <button
            className="language-button"
            onClick={() => {
              setLanguage(language === "es" ? "en" : "es");
              setMenuOpen(false);
            }}
          >
            {language === "es" ? "EN US" : "ES CO"}
          </button>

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

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">{t.tag}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <a href="#aventuras" className="primary-button">
              {t.explore} →
            </a>
            <div className="hero-location">⌖ {t.location}</div>
          </div>

          <div className="hero-decoration">
            <span>ADVENTURE</span>
            <span>EXPLORE</span>
            <span>DISCOVER</span>
          </div>
        </section>

        
<section className="section hotel-section" id="hotel">
  <div className="section-heading">
    <span className="eyebrow">SAM'S VIP HOSTEL</span>
    <h2>{t.hotelTitle}</h2>
    <p>{t.hotelText}</p>
  </div>

  {/* TARJETAS DE INFORMACIÓN */}
  <div className="hotel-information">

    <div className="information-card">
      <span className="info-icon">⌖</span>
      <h3>{t.location}</h3>
      <p>San Gil, Santander</p>
      <a href={mapUrl} target="_blank" rel="noreferrer">
        {t.map} →
      </a>
    </div>

    <div className="information-card">
      <span className="info-icon">✉</span>
      <h3>{t.email}</h3>
      <p>{'Samshostel@gmail.com'}</p>
    </div>

    <div className="information-card">
      <span className="info-icon">◉</span>
      <h3>WhatsApp</h3>
      <p>+57 310 249 7400</p>
      <a
        href={hotelWhatsApp}
        target="_blank"
        rel="noreferrer"
        aria-label={language === "es" ? "Contactar al hotel por WhatsApp" : "Contact the hostel on WhatsApp"}
      >
        {language === "es" ? "Escríbenos" : "Message us"} ↗
      </a>
    </div>

  </div>

  {/* MAPA: FUERA DE LA CUADRÍCULA DE TARJETAS */}
  <div className="location-section">

    <div className="location-heading">
      <div>
        <span className="eyebrow">
          {language === "es" ? "ENCUÉNTRANOS" : "FIND US"}
        </span>

        <h3>
          {language === "es"
            ? "Estamos en el corazón de San Gil"
            : "We are in the heart of San Gil"}
        </h3>

        <p>
          Carrera 10 #12-33, San Gil, Santander, Colombia
        </p>
      </div>

      <a
        href={mapUrl}
        target="_blank"
        rel="noreferrer"
        className="primary-button"
      >
        {language === "es" ? "Cómo llegar" : "Get directions"} ↗
      </a>
    </div>

    <div className="map-container">
      <iframe
        src={mapEmbedUrl}
        title="Sam's VIP Hostel - Google Maps"
        width="100%"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

  </div>
</section>


        <section className="section adventure-section" id="aventuras">
          <div className="section-heading">
            <span className="eyebrow">EXPLORE SANTANDER</span>
            <h2>{t.adventureTitle}</h2>
            <p>{t.adventureText}</p>
          </div>
          {renderCards(activities, "activities")}
        </section>

        <section className="section packages-section" id="paquetes">
          <div className="section-heading">
            <span className="eyebrow">SPECIAL EXPERIENCES</span>
            <h2>{t.packagesTitle}</h2>
            <p>{t.packagesText}</p>
          </div>
          {renderCards(adventurePackages, "packages")}
        </section>

        <section className="section circuits-section" id="circuitos">
          <div className="section-heading">
            <span className="eyebrow">TAKE THE CHALLENGE</span>
            <h2>{t.circuitsTitle}</h2>
            <p>{t.circuitsText}</p>
          </div>
          {renderCards(circuits, "circuits")}
        </section>

        <section className="section spa-section" id="spa">
          <div className="section-heading">
            <span className="eyebrow">THE PLEASURE OF REST</span>
            <h2>{t.spaTitle}</h2>
            <p>{t.spaText}</p>
          </div>
          {renderCards(wellnessServices, "spa")}
        </section>

        <section className="contact-section" id="contacto">
          <span className="eyebrow">SAM'S VIP HOSTEL · SAN GIL</span>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>

          <div className="contact-actions">
            <a
              href={hotelWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              {language === "es" ? "Contáctanos por WhatsApp" : "Contact us on WhatsApp"} ↗
            </a>

            <a href="#aventuras" className="secondary-button">
              {t.explore} →
            </a>
          </div>

          <span className="contact-location">
            ⌖ San Gil · Santander · Colombia
          </span>
        </section>
      </main>

      <footer className="footer">
        <div className="brand footer-brand">
          <span className="brand-icon">S</span>
          <span>
            <strong>SAM'S VIP</strong>
            <small>HOSTEL</small>
          </span>
        </div>
        <p>San Gil · Santander · Colombia</p>
        <small>© {new Date().getFullYear()} Sam's VIP Hostel. {t.footer}</small>
      </footer>

      {renderDetails()}
    </div>
  );
}

export default App;
