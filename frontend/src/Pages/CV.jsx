import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useState } from "react";

const experience = [
  {
    year: "2026",
    items: [
      { role: "Réalisateur & directeur de la photographie", project: "Investinn", type: "Publicité" },
      { role: "Photographe", project: "Hermès", type: "Photographie" },
      { role: "Live & webinaire", project: "Ramify", type: "Production live" },
    ],
  },
  {
    year: "2025",
    items: [
      { role: "Live & communication", project: "Hermès", type: "Production live" },
      { role: "Photographe & vidéo", project: "Grand Prix de France Historique", type: "Événement" },
    ],
  },
  {
    year: "2024",
    items: [
      { role: "1st AC", project: "À Contrechamp", type: "Court métrage" },
      { role: "Régisseur", project: "En Aparté — Flab Pod / Canal+", type: "Télévision" },
      { role: "Réalisateur & directeur de la photographie", project: "The Beauty of Time", type: "Publicité" },
    ],
  },
  {
    year: "2023",
    items: [
      { role: "Réalisateur & directeur de la photographie", project: "AFPA", type: "Publicité" },
      { role: "Lumière & cadre", project: "Hermès Paris", type: "Publicité" },
    ],
  },
  {
    year: "2022",
    items: [
      { role: "Réalisateur & directeur de la photographie", project: "Allez Vous Faire", type: "Court métrage" },
      { role: "1st AC", project: "The Big Kaboom — Beau Bandit", type: "Clip" },
      { role: "1st AC", project: "Braise — Lotti", type: "Clip" },
      {
        role: "Directeur de la photographie",
        project: "Tourner La Page",
        type: "Court métrage · Prix du Jury et du Public",
        label: "Court métrage",
        awarded: true,
      },
    ],
  },
  {
    year: "2021",
    items: [
      { role: "Réalisateur", project: "À la manière de “Euphoria”", type: "" },
    ],
  },
];

const education = [
  { year: "2019—2022", title: "CinéCréatis", detail: "Réalisateur Concepteur Audiovisuel · RNCP niveau VI" },
  { year: "2022", title: "Panavision", detail: "Stage" },
  { year: "2021", title: "Riot House Production", detail: "Stage" },
  { year: "2019", title: "Baccalauréat scientifique", detail: "Bac S" },
];

const CV = () => {
  const [selectedLabel, setSelectedLabel] = useState("Tous");
  const labels = [
    "Tous",
    "Publicité",
    "Photographie",
    "Production live",
    "Événement",
    "Court métrage",
    "Clip",
    "Télévision",
  ];
  const filteredExperience = experience
    .map((year) => ({
      ...year,
      items: selectedLabel === "Tous"
        ? year.items
        : year.items.filter((item) => (item.label || item.type) === selectedLabel),
    }))
    .filter((year) => year.items.length > 0);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto w-full max-w-[1280px] bg-[#171615]/95 px-4 pb-8 pt-10 shadow-[0_0_80px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:px-6 lg:px-10 lg:pt-16">
        <header className="mb-10 flex flex-col gap-6 border-b border-white/10 pb-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {/* <h1 className="text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-8xl">
              Mathis <span className="text-[#F97316]">Lunot</span>
            </h1> */}
            <p className="mt-4 max-w-xl text-2xl text-white/60">
              Directeur de la photographie · Photographe
            </p>
          </div>
          <section aria-labelledby="cv-contact-title" className="space-y-2 lg:text-right">
            <h2
              id="cv-contact-title"
              className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45"
            >
              Me contacter
            </h2>
            <a
              href="mailto:fulmo.films@gmail.com"
              className="inline-block text-base font-medium text-white transition-colors hover:text-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] sm:text-lg"
            >
              fulmo.films@gmail.com
            </a>
          </section>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(220px,0.32fr)_minmax(0,1fr)] lg:gap-16">
          <aside>
            <div className="lg:sticky lg:top-8">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                Parcours scolaire
              </h2>
              <div className="space-y-3">
                {education.map((item) => (
                  <article key={`${item.year}-${item.title}`} className="border-l border-white/10 px-5 py-2">
                    <p className="text-xs font-semibold text-[#F97316]">{item.year}</p>
                    <h3 className="mt-1 font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </aside>

          <section>
            <div className="mb-6 flex flex-col gap-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                Expériences pro
              </h2>
              <div className="flex flex-wrap gap-2" aria-label="Filtrer les expériences">
                {labels.map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedLabel(label)}
                    aria-pressed={selectedLabel === label}
                    className={`border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      selectedLabel === label
                        ? "border-[#F97316] bg-[#F97316] text-black"
                        : "border-white/10 text-white/55 hover:border-[#F97316]/50 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute bottom-4 left-[13px] top-4 w-px bg-gradient-to-b from-[#F97316] via-white/15 to-transparent" />

              <div className="space-y-10">
                {filteredExperience.map((year) => (
                  <section key={year.year} className="relative pl-12 sm:pl-20">
                    <div className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#F97316]/70 bg-[#0a0908] shadow-[0_0_18px_rgba(249,115,22,0.25)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                    </div>
                    <p className="absolute left-0 top-10 hidden -translate-x-[1px] text-[10px] font-semibold tracking-[0.18em] text-white/35 sm:block">
                      {year.year}
                    </p>

                    <div className="mb-4 sm:hidden">
                      <span className="text-sm font-semibold text-[#F97316]">{year.year}</span>
                    </div>

                    <div className="space-y-2">
                      {year.items.map((item) => (
                        <article
                          key={`${year.year}-${item.project}-${item.role}`}
                          className={`group border border-white/[0.07] px-5 py-5 transition-all duration-300 hover:border-[#F97316]/50 hover:bg-[#F97316]/[0.035] ${
                            item.awarded ? "border-[#F97316]/25 bg-[#F97316]/[0.035]" : "bg-white/[0.015]"
                          }`}
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <h3 className="text-base font-semibold leading-snug sm:text-lg">
                                {item.project}
                              </h3>
                              <p className="mt-1 text-sm text-white/55">{item.role}</p>
                            </div>
                            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F97316]">
                              {item.type}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CV;