"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Link from "next/link";
import { useState } from "react";

// --- ICONES ---
const ArrowUpRight = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M7 17L17 7M17 7H7M17 7V17"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const SearchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const MapPin = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const CalendarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);
const CarIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M5 17h14M16 17v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4h2m12 0a2 2 0 1 0 4 0m-4 0a2 2 0 1 1-4 0m-4 0h8M6 13v4m8-8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4" />
  </svg>
);
const PlaneIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </svg>
);
const CompassIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);
const HeadsetIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-urja-black text-white font-sans selection:bg-urja-red selection:text-white overflow-x-hidden relative">
      {/* --- ARRIÈRE-PLAN GLOBAL (Pour le glassmorphism) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-urja-red/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      {/* --- 2. HERO SECTION (Avec barre de recherche intégrée) --- */}
      <section className="relative min-h-[90vh] w-full flex flex-col justify-center pt-32 pb-12 overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop"
            alt="Voiture de luxe sombre"
            className="w-full h-full object-cover object-[80%_center] opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-urja-black via-urja-black/80 to-transparent"></div>
        </div>

        {/* Contenu principal (Texte) */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-grow">
          <div className="flex flex-col justify-center pt-10">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-[1px] w-10 bg-urja-red"></span>
              <span className="text-white text-[11px] tracking-[0.3em] uppercase font-bold">
                Réservez maintenant
              </span>
            </div>

            <h1 className="font-display text-5xl lg:text-7xl xl:text-[5.5rem] font-medium text-white leading-[1.05] mb-6">
              Rapide & <br />
              <span className="italic text-gray-300 font-light">
                Abordable.
              </span>
            </h1>

            <p className="text-gray-400 text-base lg:text-lg font-light mb-8 max-w-md leading-relaxed">
              Vivez l'expérience de conduite ultime avec notre flotte de
              véhicules premium au Maroc. Une sélection exclusive pour vos
              déplacements.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
              <div className="border-l border-urja-red pl-6">
                <p className="text-white text-2xl font-display italic">
                  Audi RS6
                </p>
                <p className="text-gray-400 font-light mt-1 text-xs uppercase tracking-widest">
                  À partir de{" "}
                  <span className="text-white font-medium">2500 DH</span> / jour
                </p>
              </div>
              <button className="bg-white text-urja-black px-8 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all shadow-xl">
                Réserver
              </button>
            </div>

            <div className="flex gap-6">
              <a
                href="#"
                className="text-[10px] text-gray-500 uppercase tracking-widest hover:text-white transition"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-[10px] text-gray-500 uppercase tracking-widest hover:text-white transition"
              >
                Facebook
              </a>
              <a
                href="#"
                className="text-[10px] text-gray-500 uppercase tracking-widest hover:text-white transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hidden lg:block"></div>
        </div>

        {/* BARRE DE RECHERCHE (Intégrée dans le flux, plus d'absolute) */}
        <div className="relative z-20 w-full max-w-5xl mx-auto px-6 mt-12">
          <div className="bg-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] p-6 border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              <div className="space-y-2 group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] group-focus-within:text-urja-red transition-colors">
                  Lieu de prise en charge
                </label>
                <div className="flex items-center gap-3 border-b border-white/20 pb-2 focus-within:border-urja-red transition-colors">
                  <MapPin />
                  <input
                    type="text"
                    defaultValue="Agadir"
                    className="w-full bg-transparent outline-none text-sm font-light text-white placeholder-gray-500"
                  />
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] group-focus-within:text-urja-red transition-colors">
                  Date de départ
                </label>
                <div className="flex items-center gap-3 border-b border-white/20 pb-2 focus-within:border-urja-red transition-colors">
                  <CalendarIcon />
                  <input
                    type="date"
                    className="w-full bg-transparent outline-none text-sm font-light text-white [color-scheme:dark]"
                  />
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] group-focus-within:text-urja-red transition-colors">
                  Date de retour
                </label>
                <div className="flex items-center gap-3 border-b border-white/20 pb-2 focus-within:border-urja-red transition-colors">
                  <CalendarIcon />
                  <input
                    type="date"
                    className="w-full bg-transparent outline-none text-sm font-light text-white [color-scheme:dark]"
                  />
                </div>
              </div>
              <button className="bg-urja-red text-white py-3.5 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center justify-center gap-2 h-[44px] shadow-lg shadow-urja-red/30">
                <SearchIcon /> Rechercher
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. VÉHICULES (Cartes Glassmorphism) --- */}
      <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-urja-red font-bold text-xs uppercase tracking-[0.3em]">
              Notre Flotte
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium mt-4">
              Véhicules d'exception
            </h2>
          </div>
          <Link
            href="/vehicules"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition border-b border-transparent hover:border-urja-red pb-1"
          >
            Voir toute la collection <ArrowUpRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Dacia Duster",
              cat: "SUV",
              price: "350",
              img: "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?q=80&w=800&auto=format&fit=crop",
            },
            {
              name: "Renault Clio 5",
              cat: "Citadine",
              price: "250",
              img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
            },
            {
              name: "Hyundai Tucson",
              cat: "SUV",
              price: "450",
              img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=800&auto=format&fit=crop",
            },
          ].map((car, i) => (
            <div
              key={i}
              className="group cursor-pointer bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
            >
              <div className="h-[220px] overflow-hidden relative m-2 rounded-xl">
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest border border-white/20 rounded-full">
                  {car.cat}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
                  <div>
                    <h3 className="font-display text-2xl font-medium group-hover:text-urja-red transition-colors">
                      {car.name}
                    </h3>
                    <div className="flex gap-3 text-[11px] text-gray-400 uppercase tracking-wider mt-2">
                      <span>5 places</span> • <span>Manuelle</span> •{" "}
                      <span>Clim</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium text-lg">
                      {car.price} DH
                    </p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                      / jour
                    </p>
                  </div>
                </div>
                <Link
                  href={`/vehicules/1`}
                  className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-white hover:text-urja-red transition-all"
                >
                  Découvrir <ArrowUpRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 4. SERVICES (Glassmorphism) --- */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div>
              <span className="text-urja-red font-bold text-xs uppercase tracking-[0.3em]">
                Ce que nous faisons
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-medium mt-4">
                Services exclusifs
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm text-sm font-light">
              Une gamme complète de services pour rendre votre voyage au Maroc
              inoubliable et sans stress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Location de voitures",
                desc: "Des véhicules adaptés à tous vos déplacements.",
                icon: <CarIcon />,
              },
              {
                title: "Transfert aéroport",
                desc: "Facilitez votre arrivée et votre départ.",
                icon: <PlaneIcon />,
              },
              {
                title: "Voyages & découvertes",
                desc: "Partez découvrir le Maroc à votre rythme.",
                icon: <CompassIcon />,
              },
              {
                title: "Assistance client",
                desc: "Un accompagnement pour votre réservation.",
                icon: <HeadsetIcon />,
              },
            ].map((service, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-default"
              >
                <div className="text-urja-red mb-6">{service.icon}</div>
                <h3 className="font-display text-xl font-medium mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. POURQUOI NOUS (Glassmorphism) --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
              alt="Conduite"
              className="w-full h-[600px] object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 border border-white/10"
            />
            <div className="absolute -bottom-6 -right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-8 hidden md:block rounded-2xl">
              <p className="font-display text-4xl font-medium text-white italic">
                15+
              </p>
              <p className="text-[10px] uppercase tracking-widest text-gray-300 mt-2">
                Années d'expérience
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-4xl md:text-5xl font-medium mb-12">
              Pourquoi choisir <br />
              <span className="italic text-gray-400">Ourja Tours ?</span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  num: "01",
                  title: "Réservation simple",
                  desc: "Un parcours rapide et intuitif.",
                },
                {
                  num: "02",
                  title: "Tarifs transparents",
                  desc: "Une présentation claire des prix.",
                },
                {
                  num: "03",
                  title: "Véhicules adaptés",
                  desc: "Pour différents besoins et budgets.",
                },
                {
                  num: "04",
                  title: "Accompagnement",
                  desc: "Une assistance pour les clients.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-8 items-start bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/5 group hover:border-white/20 transition-all"
                >
                  <span className="font-display text-xl text-urja-red/50 group-hover:text-urja-red transition-colors pt-1">
                    {item.num}
                  </span>
                  <div>
                    <h4 className="font-medium text-lg mb-1 text-white">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-sm font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
