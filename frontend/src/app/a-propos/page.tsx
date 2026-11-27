"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

// --- ICONES ---
const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const ShieldIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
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
const HeartIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-urja-black text-white font-sans selection:bg-urja-red selection:text-white overflow-x-hidden relative">
      {/* --- IMAGE DE FOND PLEIN ÉCRAN (Style Route Maroc) --- */}
      {/* --- IMAGE DE FOND PLEIN ÉCRAN (Plus visible) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop"
          alt="Route au Maroc"
          /* Opacité augmentée à 40% pour bien voir le paysage */
          className="w-full h-full object-cover opacity-40"
        />
        {/* Dégradé adouci : on laisse plus de place à l'image, on assombrit juste les bords */}
        <div className="absolute inset-0 bg-gradient-to-r from-urja-black/80 via-urja-black/50 to-urja-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-urja-black via-transparent to-urja-black/60"></div>
      </div>

      <Navbar />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20">
        {/* --- HERO SECTION (Éditorial) --- */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-urja-red"></span>
            <span className="text-urja-red text-[11px] tracking-[0.3em] uppercase font-bold">
              Notre Histoire
            </span>
          </div>
          <h1 className="font-display text-5xl lg:text-7xl font-medium leading-[1.05] mb-6 max-w-4xl drop-shadow-lg">
            L'excellence de la route, <br />
            <span className="italic text-gray-400 font-light">
              l'âme du Maroc.
            </span>
          </h1>
          <p className="text-lg text-gray-300 font-light max-w-2xl leading-relaxed drop-shadow-md">
            Depuis plus de 10 ans, Urja Tours redéfinit les standards de la
            location de voitures au Maroc. Nous ne louons pas des véhicules,
            nous offrons des expériences de conduite inoubliables.
          </p>
        </div>

        {/* --- SECTION : NOTRE HISTOIRE & IMAGE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-urja-red/10 rounded-3xl transform rotate-3 scale-105"></div>
            <img
              src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=2070&auto=format&fit=crop"
              alt="Notre flotte"
              className="relative z-10 rounded-3xl w-full h-[500px] object-cover border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Badge d'expérience */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl hidden md:block">
              <p className="font-display text-4xl font-bold text-white italic">
                10+
              </p>
              <p className="text-[10px] uppercase tracking-widest text-gray-300 mt-1">
                Années d'excellence
              </p>
            </div>
          </div>

          {/* Texte */}
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-medium mb-6">
              Plus qu'un simple loueur, <br />
              <span className="text-urja-red italic">
                un partenaire de voyage.
              </span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed">
              Tout a commencé avec une passion : celle de la route et de la
              découverte. Nous avons constaté que trouver une voiture de
              qualité, fiable et élégante au Maroc pouvait être un parcours du
              combattant.
            </p>
            <p className="text-gray-400 font-light leading-relaxed">
              C'est pourquoi nous avons créé Urja Tours. Une agence qui allie la
              rigueur d'un service premium à la chaleur de l'accueil marocain.
              Chaque véhicule de notre flotte est sélectionné avec soin,
              entretenu avec rigueur et préparé avec passion pour votre plus
              grand plaisir.
            </p>
            <ul className="space-y-4 mt-8">
              {[
                "Une flotte récente et variée (Citadines, SUV, Luxe).",
                "Un service client disponible 24/7.",
                "Des tarifs transparents, sans frais cachés.",
                "Une expertise locale inégalée.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 text-urja-red">
                    <CheckIcon />
                  </div>
                  <span className="text-gray-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- SECTION : NOS VALEURS (Glassmorphism) --- */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <span className="text-urja-red font-bold text-[11px] uppercase tracking-[0.3em]">
              Ce qui nous anime
            </span>
            <h2 className="font-display text-4xl font-medium mt-4">
              Nos Valeurs Fondamentales
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "L'Excellence",
                desc: "Nous ne faisons aucun compromis sur la qualité de nos véhicules et de notre service.",
                icon: <StarIcon />,
              },
              {
                title: "La Confiance",
                desc: "Transparence totale sur les prix, l'assurance et l'état des véhicules.",
                icon: <ShieldIcon />,
              },
              {
                title: "L'Aventure",
                desc: "Nous vous encourageons à explorer le Maroc, des côtes aux montagnes, en toute liberté.",
                icon: <CompassIcon />,
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-urja-red/10 rounded-xl flex items-center justify-center text-urja-red mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="font-display text-xl font-medium mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION : CHIFFRES CLÉS (Bandeau) --- */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 lg:p-16 mb-32 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <p className="font-display text-5xl font-bold text-white mb-2">
              500+
            </p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              Clients satisfaits
            </p>
          </div>
          <div className="w-[1px] h-16 bg-white/10 hidden md:block"></div>
          <div className="text-center md:text-left">
            <p className="font-display text-5xl font-bold text-white mb-2">
              50+
            </p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              Véhicules premium
            </p>
          </div>
          <div className="w-[1px] h-16 bg-white/10 hidden md:block"></div>
          <div className="text-center md:text-left">
            <p className="font-display text-5xl font-bold text-white mb-2">
              24/7
            </p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              Assistance routière
            </p>
          </div>
          <div className="w-[1px] h-16 bg-white/10 hidden md:block"></div>
          <div className="text-center md:text-left">
            <p className="font-display text-5xl font-bold text-white mb-2">
              4.9/5
            </p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              Note moyenne
            </p>
          </div>
        </div>

        {/* --- SECTION : CITATION / CTA --- */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex justify-center mb-6 text-urja-red">
            <HeartIcon />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight mb-8">
            "Le voyage est la seule chose qu'on achète et qui nous rend plus{" "}
            <span className="italic text-urja-red">riche.</span>"
          </h2>
          <p className="text-gray-400 mb-10 font-light">
            Prêt à vivre l'expérience Urja Tours ? Découvrez notre flotte et
            réservez votre prochaine aventure.
          </p>
          <Link
            href="/vehicules"
            className="inline-block bg-white text-urja-black px-10 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all shadow-xl"
          >
            Découvrir nos véhicules
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
