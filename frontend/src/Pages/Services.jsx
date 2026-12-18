import { useEffect, useRef, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Lanyard from "../Components/Lanyard";

const services = [
  {
    title: "Direction de la photographie",
    description:
      "Penser la lumière, les mouvements de caméra et les cadrages pour donner une identité visuelle propre à votre projet.",
  },
  {
    title: "Réalisation",
    description:
      "De l’écriture à la livraison, je travaille sur la vision globale du projet.",
  },
  {
    title: "Photographie",
    description:
      "Jouer avec la lumière et la composition pour créer des images authentiques et valoriser chaque sujet. Portraits, packshots, photos de groupe ou d’événement.",
  },
  {
    title: "Étalonnage",
    description:
      "Travailler la colorimétrie pour apporter une atmosphère et une cohérence visuelle à vos projets.",
  },
];

const Services = () => {
  const [isCardVisible, setIsCardVisible] = useState(false);
  const cardButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isCardVisible) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsCardVisible(false);
        cardButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCardVisible]);

  return (
    <div>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8 lg:py-16">

        <section
          aria-label="Services proposés"
          className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {services.map(({ title, description }) => (
            <article
              key={title}
              className="flex h-full min-h-64 flex-col rounded-lg border border-white/10 bg-[#171615]/80 p-6 transition-colors hover:border-[#F97316]/60 sm:p-8"
            >
              <h2 className="min-h-16 text-2xl font-semibold">{title}</h2>
              <p className="mt-4 min-h-24 flex-1 text-base leading-6 text-white/70">
                {description}
              </p>
            </article>
          ))}
        </section>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-white/70">
            Vous avez un projet en tête ? Parlons de ce que vous souhaitez créer.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:fulmo.films@gmail.com"
              className="inline-flex items-center rounded border border-[#F97316] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#F97316]"
            >
              Discutons de votre projet
            </a>
            <button
              ref={cardButtonRef}
              type="button"
              aria-expanded={isCardVisible}
              aria-controls="contact-card-dialog"
              onClick={() => setIsCardVisible(true)}
              className="group inline-flex items-center gap-2.5 rounded border border-white/15 px-5 py-3 font-semibold text-white/75 transition-colors hover:border-[#F97316]/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 text-[#F97316] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
              >
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                <circle cx="9" cy="11" r="2" />
                <path d="M6.5 15.5c.6-1.1 1.4-1.5 2.5-1.5s1.9.4 2.5 1.5M14.5 10h3M14.5 14h3" />
              </svg>
              <span>Prenez ma carte</span>
            </button>
          </div>
        </div>
      </main>
      {isCardVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4">
          <button
            type="button"
            aria-label="Fermer la carte de visite"
            onClick={() => {
              setIsCardVisible(false);
              cardButtonRef.current?.focus();
            }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <section
            id="contact-card-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-card-title"
            className="relative z-10 flex w-full max-w-3xl flex-col items-center"
          >
            <div className="flex w-full items-center justify-between px-3">
              <h2
                id="contact-card-title"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65"
              >
                Mathis Lunot · Directeur de la photographie
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setIsCardVisible(false);
                  cardButtonRef.current?.focus();
                }}
                className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/75 transition-colors hover:border-[#F97316] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                Fermer
              </button>
            </div>
            <div className="relative h-[70vh] min-h-[520px] max-h-[700px] w-full lg:h-[82vh] lg:min-h-[640px] lg:max-h-[850px]">
              <Lanyard
                finish="glossy"
                frontImage="/images/bg.jpg"
                frontOverlay={{
                  name: "Mathis Lunot",
                  title: "Directeur de la photographie",
                  hint: "Cliquez pour retourner",
                }}
                strapImage="/images/ff.png"
                backImage="/images/contact-back.svg"
                backImageFit="contain"
                cardColor="#F2EEE7"
                edgeColor="#F97316"
                size={0.64}
                strapColor="#171717"
                damping={0.75}
                elasticity={0.3}
                breeze={0.12}
                style={{ minHeight: 0 }}
              />
            </div>
          </section>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Services;
