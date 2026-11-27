"use client";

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
const UsersIcon = () => (
  <svg
    width="18"
    height="18"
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
const FileTextIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </svg>
);
const WrenchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const DollarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const SettingsIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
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

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("Agence");

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-urja-red selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-urja-red/5 rounded-full blur-[200px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-18 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400">Bonjour, Admin</span>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold border border-white/20">
            A
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-24 pb-10 flex flex-col lg:flex-row gap-6">
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 sticky top-24 flex flex-col gap-1">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-2">
              Menu Principal
            </p>
            {[
              {
                name: "Tableau de bord",
                icon: <LayoutDashboard />,
                link: "/admin/dashboard",
              },
              {
                name: "Véhicules",
                icon: <CarIcon />,
                link: "/admin/vehicules",
              },
              {
                name: "Réservations",
                icon: <CalendarIcon />,
                link: "/admin/reservations",
              },
              { name: "Clients", icon: <UsersIcon />, link: "/admin/clients" },
              {
                name: "Contrats & Départs",
                icon: <FileTextIcon />,
                link: "/admin/contrats",
              },
              {
                name: "Maintenance",
                icon: <WrenchIcon />,
                link: "/admin/maintenance",
              },
              { name: "Finance", icon: <DollarIcon />, link: "/admin/finance" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Paramètres" ? "bg-urja-red text-white shadow-lg shadow-urja-red/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <div className="border-t border-white/10 mt-4 pt-4">
              <Link
                href="/admin/parametres"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest bg-urja-red text-white shadow-lg shadow-urja-red/20 transition-all"
              >
                <SettingsIcon /> Paramètres
              </Link>
              <Link
                href="/"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-urja-red transition-all mt-1"
              >
                <LogOut /> Déconnexion
              </Link>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-6">
            <h1 className="font-display text-3xl font-medium mb-1">
              Paramètres
            </h1>
            <p className="text-gray-400 text-sm font-light">
              Configurez votre agence et vos préférences.
            </p>
          </div>

          {/* Onglets */}
          <div className="flex gap-2 mb-6 border-b border-white/10 pb-2 overflow-x-auto">
            {["Agence", "Tarifs & Taxes", "Utilisateurs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${activeTab === tab ? "text-urja-red border-b-2 border-urja-red" : "text-gray-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Contenu Agence */}
          {activeTab === "Agence" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
              <h2 className="font-display text-xl font-medium mb-6">
                Informations de l'agence
              </h2>
              <form className="space-y-5 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Nom de l'agence
                    </label>
                    <input
                      type="text"
                      defaultValue="Urja Tours"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      defaultValue="+212 6 00 00 00 00"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Email de contact
                  </label>
                  <input
                    type="email"
                    defaultValue="contact@urjatours.ma"
                    className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Adresse
                  </label>
                  <input
                    type="text"
                    defaultValue="Avenue Hassan II, Agadir 80000, Maroc"
                    className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Devise
                  </label>
                  <select className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition">
                    <option>MAD (Dirham marocain)</option>
                    <option>EUR (Euro)</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="bg-white text-urja-black px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all mt-2"
                >
                  Enregistrer
                </button>
              </form>
            </div>
          )}

          {/* Contenu Tarifs */}
          {activeTab === "Tarifs & Taxes" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
              <h2 className="font-display text-xl font-medium mb-6">
                Tarifs par défaut & Taxes
              </h2>
              <form className="space-y-5 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Frais de service (DH)
                    </label>
                    <input
                      type="number"
                      defaultValue="150"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Assurance tous risques (DH/jour)
                    </label>
                    <input
                      type="number"
                      defaultValue="200"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Taux de TVA (%)
                    </label>
                    <input
                      type="number"
                      defaultValue="20"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Caution par défaut (DH)
                    </label>
                    <input
                      type="number"
                      defaultValue="5000"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="bg-white text-urja-black px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all mt-2"
                >
                  Enregistrer
                </button>
              </form>
            </div>
          )}

          {/* Contenu Utilisateurs */}
          {activeTab === "Utilisateurs" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-display text-xl font-medium">
                  Utilisateurs administrateurs
                </h2>
                <button className="bg-urja-red text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-2">
                  <PlusIcon /> Inviter
                </button>
              </div>
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold">Nom</th>
                      <th className="px-6 py-4 font-bold">Email</th>
                      <th className="px-6 py-4 font-bold">Rôle</th>
                      <th className="px-6 py-4 font-bold">
                        Dernière connexion
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      {
                        name: "Admin Principal",
                        email: "admin@urjatours.ma",
                        role: "Super Admin",
                        lastLogin: "Aujourd'hui, 08:30",
                      },
                      {
                        name: "Agent Agence",
                        email: "agent@urjatours.ma",
                        role: "Agent",
                        lastLogin: "Hier, 18:45",
                      },
                    ].map((user, i) => (
                      <tr key={i} className="hover:bg-white/5 transition">
                        <td className="px-6 py-4 font-medium text-white">
                          {user.name}
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {user.email}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 rounded bg-white/10 text-[9px] font-bold uppercase tracking-widest text-gray-300">
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {user.lastLogin}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
