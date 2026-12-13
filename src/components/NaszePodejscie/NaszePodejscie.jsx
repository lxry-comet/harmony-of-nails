import "./NaszePodejscie.css";

const BASE = import.meta.env.BASE_URL;
const salonImg = `${BASE}images/beautifulLifeSalon.jpg`;
const gabinetImg = `${BASE}images/beauty_krzeslo.jpg`;

const features = [
  {
    title: "Starannie dobrane produkty",
    text: "Profesjonalne materiały dopasowane do rodzaju zabiegu.",
    icon: (
      <path d="M9 2h6v2l-1 2v3.2l4.5 8.3A2 2 0 0 1 16.7 20H7.3a2 2 0 0 1-1.8-2.5L10 9.2V6L9 4V2z" />
    ),
  },
  {
    title: "Higiena i sterylizacja",
    text: "Odpowiednio przygotowane i sterylizowane narzędzia.",
    icon: (
      <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1 6v3H8v2h3v3h2v-3h3v-2h-3V8h-2z" />
    ),
  },
  {
    title: "Elastyczne godziny wizyt",
    text: "Staramy się dopasować terminy do Twojego planu dnia.",
    icon: (
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l4 2.4-1 1.7-5-3V7h2z" />
    ),
  },
  {
    title: "Wiele usług w jednym miejscu",
    text: "Rzęsy, brwi, pedicure i pielęgnacja.",
    icon: (
      <path d="M12 2l2.4 6.6L21 9l-5 4.4L17.6 20 12 16.5 6.4 20 8 13.4 3 9l6.6-.4L12 2z" />
    ),
  },
];

export default function NaszePodejscie() {
  return (
    <section className="podejscie" id="podejscie">
      <div className="podejscie__container">
        <header className="podejscie__header">
          <span className="podejscie__kicker">Poznaj Beautiful Life</span>
          <h2 className="podejscie__title">Nasze podejście</h2>
          <p className="podejscie__tagline">Piękno • Bezpieczeństwo • Komfort</p>
          <p className="podejscie__lead">
            Zapraszamy do naszego salonu w samym centrum Świnoujścia! Zadbaliśmy o to,
            aby każda wizyta była przyjemnym i komfortowym doświadczeniem.
          </p>
        </header>

        <div className="podejscie__content">
          <ul className="podejscie__list">
            {features.map((f) => (
              <li className="podejscie__item" key={f.title}>
                <span className="podejscie__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    {f.icon}
                  </svg>
                </span>
                <div>
                  <h3 className="podejscie__item-title">{f.title}</h3>
                  <p className="podejscie__item-text">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="podejscie__photos">
            <img
              className="podejscie__photo podejscie__photo--main"
              src={gabinetImg}
              alt="Wnętrze gabinetu Beautiful Life"
              loading="lazy"
            />
            <img
              className="podejscie__photo podejscie__photo--side"
              src={salonImg}
              alt="Salon Beautiful Life w Świnoujściu"
              loading="lazy"
            />
          </div>
        </div>

        <p className="podejscie__outro">
          Beautiful Life – żyj pięknie. <strong>Zapraszamy!</strong>
        </p>
      </div>
    </section>
  );
}
