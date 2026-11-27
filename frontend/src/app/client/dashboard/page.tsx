"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";

// --- ICONES ---
const LayoutDashboard = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
);
const CarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 17h14M16 17v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4h2m12 0a2 2 0 1 0 4 0m-4 0a2 2 0 1 1-4 0m-4 0h8M6 13v4m8-8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4" />
  </svg>
);
const UserIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const CreditCard = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);
const LogOut = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" x2="9" y1="12" y2="12" />
  </svg>
);
const PlusIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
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
const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("Tableau de bord");

  // Données fictives de l'utilisateur
  const user = {
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@exemple.com",
    memberSince: "Membre depuis 2022",
    loyaltyPoints: 1250,
  };

  // Données de la réservation en cours
  const currentBooking = {
    id: "RES-2024-001",
    car: "Audi RS6",
    img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=800&auto=format&fit=crop",
    startDate: "24 Avril 2024",
    endDate: "28 Avril 2024",
    pickup: "Agadir, Maroc",
    status: "En cours",
    price: "7500 DH",
  };

  // Données de l'historique
  const pastBookings = [
    {
      id: "RES-2023-089",
      car: "Mercedes GLC",
      date: "12 Dec 2023",
      price: "3200 DH",
      status: "Terminé",
    },
    {
      id: "RES-2023-054",
      car: "Range Rover Evoque",
      date: "05 Juil 2023",
      price: "4500 DH",
      status: "Terminé",
    },
    {
      id: "RES-2023-012",
      car: "BMW X5",
      date: "15 Mars 2023",
      price: "3800 DH",
      status: "Annulé",
    },
  ];

  return (
    <main className="min-h-screen bg-urja-black text-white font-sans selection:bg-urja-red selection:text-white overflow-x-hidden">
      {/* --- ARRIÈRE-PLAN GLOBAL --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-urja-red/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      {/* --- CONTENU PRINCIPAL (Grille avec Sidebar) --- */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row gap-8">
        {/* --- SIDEBAR (Menu Latéral) --- */}
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 sticky top-28 flex flex-col gap-2">
            <div className="flex items-center gap-3 p-3 mb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-urja-red/20 border border-urja-red/30 flex items-center justify-center text-urja-red font-bold text-sm">
                JD
              </div>
              <div>
                <p className="text-sm font-medium text-white">Jean Dupont</p>
                <p className="text-[10px] text-gray-500">Membre depuis 2022</p>
              </div>
            </div>
            {[
              {
                name: "Tableau de bord",
                icon: <LayoutDashboard />,
                link: "/client/dashboard",
              },
              {
                name: "Mes Réservations",
                icon: <CarIcon />,
                link: "/client/reservations",
              },
              {
                name: "Mon Profil",
                icon: <UserIcon />,
                link: "/client/profil",
              },
              {
                name: "Paiements",
                icon: <CreditCard />,
                link: "/client/paiements",
              },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Tableau de bord" ? "bg-urja-red text-white shadow-lg shadow-urja-red/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <div className="border-t border-white/10 mt-4 pt-4">
              <Link
                href="/"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-urja-red transition-all"
              >
                <LogOut /> Déconnexion
              </Link>
            </div>
          </div>
        </aside>

        {/* --- CONTENU DU DASHBOARD --- */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <h1 className="font-display text-3xl font-medium mb-1">
                Bonjour, {user.firstName}.
              </h1>
              <p className="text-gray-400 text-sm font-light">
                Voici un résumé de votre activité.
              </p>
            </div>
            <Link
              href="/vehicules"
              className="bg-white text-urja-black px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all flex items-center gap-2"
            >
              <PlusIcon /> Nouvelle Réservation
            </Link>
          </div>

          {/* Cartes de Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Réservations
              </p>
              <p className="text-3xl font-display font-bold text-white">12</p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Points Fidélité
              </p>
              <div className="flex items-center gap-2">
                <p className="text-3xl font-display font-bold text-white">
                  {user.loyaltyPoints}
                </p>
                <span className="text-urja-red">
                  <StarIcon />
                </span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Statut
              </p>
              <p className="text-lg font-bold text-urja-red mt-1">
                Membre Premium
              </p>
            </div>
          </div>

          {/* Réservation en Cours */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-300 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-urja-red animate-pulse"></span>{" "}
              Réservation en cours
            </h2>
            <div className="bg-white/5 backdrop-blur-lg border border-urja-red/30 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center">
              <img
                src={currentBooking.img}
                alt={currentBooking.car}
                className="w-full md:w-48 h-32 object-cover rounded-xl"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-2xl font-medium">
                    {currentBooking.car}
                  </h3>
                  <span className="bg-urja-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {currentBooking.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-4">
                  Réservation N° {currentBooking.id}
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <CalendarIcon /> {currentBooking.startDate} -{" "}
                    {currentBooking.endDate}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin /> {currentBooking.pickup}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-white mb-3">
                  {currentBooking.price}
                </p>
                <button className="text-[10px] font-bold uppercase tracking-widest border border-white/20 px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
                  Voir le contrat
                </button>
              </div>
            </div>
          </div>

          {/* Historique des Réservations */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">
              Historique récent
            </h2>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400">
                  <tr>
                    <th className="px-6 py-4 font-bold">Véhicule</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {pastBookings.map((booking, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-medium">{booking.car}</td>
                      <td className="px-6 py-4 text-gray-400">
                        {booking.date}
                      </td>
                      <td className="px-6 py-4 font-medium">{booking.price}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                            booking.status === "Terminé"
                              ? "bg-green-500/10 text-green-400"
                              : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
