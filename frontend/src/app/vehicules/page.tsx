"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";

// --- ICONES ---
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
const UsersIcon = () => (
  <svg
    width="14"
    height="14"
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
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const HeartIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const ChevronDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function CataloguePage() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // --- CHARGEMENT DES VÉHICULES DEPUIS L'API ---
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await fetch("/api/vehicles", {
          headers: { Accept: "application/json" },
        });
        const data = await res.json();

        if (data.success) {
          // On affiche uniquement les voitures DISPONIBLES pour les clients
          const availableCars = data.data.filter(
            (car: any) => car.status === "available",
          );
          setVehicles(availableCars);
        }
      } catch (err) {
        console.error("Erreur de chargement", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  // --- FILTRAGE (Recherche + Catégorie) ---
  const filteredVehicles = vehicles.filter((v) => {
    const matchFilter = activeFilter === "Tous" || v.category === activeFilter;
    const searchLower = search.toLowerCase();
    const matchSearch =
      v.brand.toLowerCase().includes(searchLower) ||
      v.model.toLowerCase().includes(searchLower);
    return matchFilter && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden">
      {/* --- ARRIÈRE-PLAN GLOBAL --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      {/* --- CONTENU PRINCIPAL --- */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row gap-6">
        {/* --- SIDEBAR FILTRES --- */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 sticky top-28">
            <h3 className="text-lg font-bold mb-5">Filtres</h3>

            {/* 1. Catégorie */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3 cursor-pointer">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Catégorie
                </h4>
                <ChevronDown />
              </div>
              <div className="space-y-2.5">
                {["Tous", "SUV", "Citadine", "Luxe", "Sportive"].map((type) => (
                  <label
                    key={type}
                    onClick={() => setActiveFilter(type)}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${activeFilter === type ? "bg-red-600 border-red-600" : "border-white/30 group-hover:border-white"}`}
                    >
                      {activeFilter === type && (
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm text-gray-300 group-hover:text-white transition">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. Transmission */}
            <div className="mb-6 border-t border-white/10 pt-5">
              <div className="flex justify-between items-center mb-3 cursor-pointer">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Transmission
                </h4>
                <ChevronDown />
              </div>
              <div className="space-y-2.5">
                {["Automatique", "Manuelle"].map((trans) => (
                  <label
                    key={trans}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div className="w-4 h-4 rounded border border-white/30 group-hover:border-white transition-colors"></div>
                    <span className="text-sm text-gray-300 group-hover:text-white transition">
                      {trans}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Prix */}
            <div className="border-t border-white/10 pt-5">
              <div className="flex justify-between items-center mb-3 cursor-pointer">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Prix / Jour
                </h4>
                <ChevronDown />
              </div>
              <input type="range" className="w-full accent-red-600" />
              <div className="flex justify-between text-[11px] text-gray-500 mt-2">
                <span>200 DH</span>
                <span>2000 DH</span>
              </div>
            </div>
          </div>
        </aside>

        {/* --- CONTENU DROIT --- */}
        <div className="flex-1">
          {/* Barre de recherche */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 mb-6">
            <div className="flex items-center bg-black/50 border border-white/10 p-3 rounded-lg w-full">
              <SearchIcon />
              <input
                type="text"
                placeholder="Rechercher une marque ou un modèle (ex: Dacia, Clio...)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm text-white ml-3 w-full placeholder-gray-500"
              />
            </div>
          </div>

          {/* Grille de voitures */}
          {isLoading ? (
            <div className="text-center text-gray-500 py-20">
              Chargement du catalogue...
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              Aucun véhicule disponible pour le moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredVehicles.map((car) => (
                <div
                  key={car.id}
                  className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-[180px] overflow-hidden bg-slate-900">
                    <img
                      src={
                        car.image_url ||
                        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    <button className="absolute top-3 right-3 text-white/70 hover:text-red-600 transition bg-black/30 backdrop-blur-md p-2 rounded-full">
                      <HeartIcon />
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold group-hover:text-red-600 transition-colors">
                        {car.brand} {car.model}
                      </h3>
                      <span className="text-[9px] font-bold uppercase tracking-widest bg-white/10 px-2 py-1 rounded text-gray-300">
                        {car.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] text-gray-400 uppercase tracking-wider mb-4 mt-auto">
                      <div className="flex items-center gap-1.5">
                        <GearIcon /> {car.transmission}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <UsersIcon /> {car.seats} Places
                      </div>
                      <div className="flex items-center gap-1.5">
                        {/* On affiche le carburant à la place de l'icône manquante */}
                        <span className="w-3.5 h-3.5 rounded-full bg-white/20 flex items-center justify-center text-[8px]">
                          ⛽
                        </span>{" "}
                        {car.fuel_type}
                      </div>
                    </div>

                    <div className="flex justify-between items-center border-t border-white/10 pt-3">
                      <div>
                        <span className="text-white font-bold text-lg">
                          {car.price_per_day} DH
                        </span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest ml-1">
                          / jour
                        </span>
                      </div>
                      <Link
                        href={`/vehicules/${car.id}`}
                        className="text-[10px] font-bold uppercase tracking-widest text-white bg-red-600 px-4 py-2 rounded-md hover:bg-red-700 transition text-center"
                      >
                        Réserver
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
