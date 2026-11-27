"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";

// --- ICONES (Je les ai raccourcies pour la lisibilité) ---
const ArrowLeft = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M19 12H5M12 19l-7-7 7-7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const ArrowRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M5 12h14M12 5l7 7-7 7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const UsersIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 0 0 7.75" />
  </svg>
);
const GearIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const FuelIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 22h12M4 9h10M4 4h10v16H4zM16 8h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M4 4v16" />
  </svg>
);
const SnowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const ShieldIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const ZapIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const SmileIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" x2="9.01" y1="9" y2="9" />
    <line x1="15" x2="15.01" y1="9" y2="9" />
  </svg>
);
const TechIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 20v-6M6 20v-4M18 20v-8" />
    <path d="M2 20h20" />
    <path d="M12 2a4 4 0 0 1 4 4c0 1.5-1 3-3 4-2-1-3-2.5-3-4a4 4 0 0 1 2-4z" />
  </svg>
);
const MapPin = () => (
  <svg
    width="16"
    height="16"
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
    width="16"
    height="16"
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

// On reçoit l'ID en prop au lieu d'utiliser useParams
export default function VehicleDetailClient({ id }: { id: string }) {
  const [activeTab, setActiveTab] = useState("Description");
  const [car, setCar] = useState<any>(null);
  const [similarCars, setSimilarCars] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVehicleData = async () => {
      try {
        const resCar = await fetch(`/api/vehicles/${id}`, {
          headers: { Accept: "application/json" },
        });
        const dataCar = await resCar.json();

        if (dataCar.success) {
          setCar(dataCar.data);
        }

        const resAll = await fetch("/api/vehicles", {
          headers: { Accept: "application/json" },
        });
        const dataAll = await resAll.json();

        if (dataAll.success) {
          const similar = dataAll.data
            .filter(
              (v: any) => v.id.toString() !== id && v.status === "available",
            )
            .slice(0, 3);
          setSimilarCars(similar);
        }
      } catch (err) {
        console.error("Erreur", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchVehicleData();
    }
  }, [id]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
        <div className="text-xl font-bold animate-pulse text-red-600">
          Chargement du véhicule...
        </div>
      </main>
    );
  }

  if (!car) {
    return (
      <main className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white">
        <h1 className="text-3xl font-bold mb-4">Véhicule introuvable</h1>
        <Link href="/vehicules" className="text-red-500 hover:underline">
          Retour au catalogue
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20">
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-white transition">
            Accueil
          </Link>
          <span>/</span>
          <Link href="/vehicules" className="hover:text-white transition">
            Véhicules
          </Link>
          <span>/</span>
          <span className="text-white">
            {car.brand} {car.model}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/10 group shadow-2xl bg-slate-900">
            <img
              src={
                car.image_url ||
                "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
              }
              alt={`${car.brand} ${car.model}`}
              className="w-full h-[400px] lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
              {car.category}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-2 drop-shadow-lg">
              {car.brand}{" "}
              <span className="italic text-gray-400">{car.model}</span>
            </h1>
            <p className="text-gray-300 text-sm font-light mb-6 drop-shadow-md">
              Performance. Élégance. Liberté.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <UsersIcon /> {car.seats} Places
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <GearIcon /> {car.transmission}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <FuelIcon /> {car.fuel_type}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <SnowIcon /> Climatisation
              </div>
            </div>

            <p className="text-sm text-gray-300 font-light mb-8 leading-relaxed drop-shadow-md">
              Découvrez la puissance et le luxe de la {car.brand} {car.model},
              une voiture d'exception pour une expérience de conduite
              inoubliable au Maroc.
            </p>

            <div className="flex items-center justify-between border-t border-white/20 pt-6 mt-auto">
              <div>
                <span className="text-3xl font-bold text-white drop-shadow-md">
                  {car.price_per_day} DH
                </span>
                <span className="text-xs text-gray-400 uppercase tracking-widest ml-2">
                  / jour
                </span>
              </div>
              <Link
                href={`/reservation?carId=${car.id}`}
                className="bg-red-600 text-white px-8 py-4 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-3 shadow-[0_0_30px_-10px_rgba(227,6,19,0.6)]"
              >
                Réserver maintenant <ArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-6 h-[2px] bg-red-600"></span> Pourquoi choisir
              cette voiture ?
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  title: "Haute performance",
                  desc: "Moteur puissant et réactif",
                  icon: <ZapIcon />,
                },
                {
                  title: "Confort premium",
                  desc: "Intérieur raffiné et spacieux",
                  icon: <SmileIcon />,
                },
                {
                  title: "Technologie avancée",
                  desc: "Équipements de pointe",
                  icon: <TechIcon />,
                },
                {
                  title: "Sécurité maximale",
                  desc: "Systèmes de sécurité avancés",
                  icon: <ShieldIcon />,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition"
                >
                  <div className="text-red-600 mb-3">{item.icon}</div>
                  <h3 className="text-sm font-bold mb-1">{item.title}</h3>
                  <p className="text-[10px] text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-full blur-2xl"></div>
              <h3 className="text-xl font-bold mb-5 flex items-center gap-2">
                <CalendarIcon /> Réservation rapide
              </h3>
              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3 bg-[#050505]/50 border border-white/10 p-3 rounded-lg">
                  <MapPin />
                  <select className="bg-transparent outline-none text-sm text-white w-full appearance-none">
                    <option>Rabat - Avenue My Slimane Hassan</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 bg-[#050505]/50 border border-white/10 p-3 rounded-lg">
                    <CalendarIcon />
                    <span className="text-xs text-gray-400">Départ</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#050505]/50 border border-white/10 p-3 rounded-lg">
                    <CalendarIcon />
                    <span className="text-xs text-gray-400">Retour</span>
                  </div>
                </div>
              </div>
              <Link
                href={`/reservation?carId=${car.id}`}
                className="w-full bg-red-600 text-white px-8 py-4 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center justify-center gap-3 shadow-[0_0_30px_-10px_rgba(227,6,19,0.6)]"
              >
                Réserver <ArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-2 flex flex-col gap-1">
              {["Description", "Caractéristiques", "Galerie", "Conditions"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition ${
                      activeTab === tab
                        ? "bg-red-600 text-white"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="lg:col-span-9 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
            <h3 className="text-lg font-bold mb-4">{activeTab}</h3>

            {activeTab === "Description" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    La {car.brand} {car.model} ({car.year}) est le choix parfait
                    pour vos déplacements. Équipée d'une boîte{" "}
                    {car.transmission} et fonctionnant au {car.fuel_type}, elle
                    offre un confort optimal pour {car.seats} passagers.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Moteur performant",
                      "Transmission " + car.transmission,
                      "Système GPS intégré",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <div className="text-red-600">
                          <CheckIcon />
                        </div>{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3 mb-6">
                    {[
                      "Intérieur premium",
                      "Apple Car & Android Auto",
                      "Caméra de recul",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <div className="text-red-600">
                          <CheckIcon />
                        </div>{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl overflow-hidden h-32 bg-slate-800">
                    <img
                      src="https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=800&auto=format&fit=crop"
                      alt="Intérieur"
                      className="w-full h-full object-cover opacity-80"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Caractéristiques" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-500 mb-1">Immatriculation</p>
                  <p className="font-bold">{car.registration_number}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-500 mb-1">Année</p>
                  <p className="font-bold">{car.year}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-500 mb-1">Catégorie</p>
                  <p className="font-bold">{car.category}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-500 mb-1">Places</p>
                  <p className="font-bold">{car.seats}</p>
                </div>
              </div>
            )}

            {(activeTab === "Galerie" || activeTab === "Conditions") && (
              <p className="text-sm text-gray-500">
                Contenu de la section {activeTab} à venir...
              </p>
            )}
          </div>
        </div>

        {similarCars.length > 0 && (
          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-6 h-[2px] bg-red-600"></span> Véhicules
                similaires
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarCars.map((similar) => (
                <Link
                  href={`/vehicules/${similar.id}`}
                  key={similar.id}
                  className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition duration-300"
                >
                  <div className="relative h-[160px] overflow-hidden bg-slate-900">
                    <img
                      src={
                        similar.image_url ||
                        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={similar.model}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm">
                        {similar.brand} {similar.model}
                      </h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
                        À partir de
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-red-500 font-bold">
                        {similar.price_per_day} DH
                      </span>
                      <span className="text-[9px] text-gray-500 uppercase block">
                        / jour
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
