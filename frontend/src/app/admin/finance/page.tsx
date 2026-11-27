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
const DownloadIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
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
const CheckCircle = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const AlertCircle = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

export default function AdminFinancePage() {
  const [activeTab, setActiveTab] = useState("Factures");
  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");

    try {
      // 1. On demande à Laravel de détruire le token en base de données
      if (token) {
        await fetch("/api/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
      }
    } catch (error) {
      console.error("Erreur lors de la déconnexion serveur", error);
    } finally {
      // 2. Quoi qu'il arrive, on nettoie le navigateur
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_role");
      localStorage.removeItem("user_name");

      // 3. On redirige et on force le rechargement complet (window.location)
      // C'est plus sûr que router.push pour vider tout l'état de React
      window.location.href = "/connexion";
    }
  };
  return (
    /* H-screen et overflow-hidden pour bloquer le scroll global */
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col">
      {/* --- ARRIÈRE-PLAN GLOBAL --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[200px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* --- NAVBAR ADMIN (Fixe) --- */}
      <nav className="flex-shrink-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-10 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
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

      {/* --- CONTENEUR PRINCIPAL (Sidebar + Contenu) --- */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* --- SIDEBAR (Fixe, scrollable si besoin mais scrollbar cachée) --- */}
        <aside className="w-64 flex-shrink-0 border-r border-white/5 bg-[#050505]/40 hidden lg:flex flex-col h-[calc(100vh-4rem)]">
          {/* Zone scrollable */}
          <div className="flex-1 overflow-y-auto scrollbar-hide p-4 pt-6">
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  item.name === "Finance"
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.icon} {item.name}
              </Link>
            ))}
          </div>

          {/* Section basse fixe (Paramètres + Déconnexion) */}
          <div className="p-4 border-t border-white/10 bg-[#050505]/80">
            <Link
              href="/admin/parametres"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <SettingsIcon /> Paramètres
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-600 hover:bg-white/5 transition-all mt-1"
            >
              <LogOut /> Déconnexion
            </button>
          </div>
        </aside>

        {/* --- CONTENU PRINCIPAL (Scrollable) --- */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          {/* ... Le reste de votre contenu (Header, Barre de recherche, Grille) ... */}
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="font-display text-3xl font-medium mb-1">
                Finance & Comptabilité
              </h1>
              <p className="text-gray-400 text-sm font-light">
                Suivez vos revenus, dépenses et factures.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="bg-white/5 border border-white/10 text-white px-4 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition">
                Exporter CSV
              </button>
              <button className="bg-urja-red text-white px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-urja-red/20">
                <PlusIcon /> Nouvelle Facture
              </button>
            </div>
          </div>

          {/* KPIs Financiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Chiffre d'affaires (Mois)
              </p>
              <p className="text-3xl font-display font-bold text-green-400">
                125 400 DH
              </p>
              <p className="text-[10px] text-gray-500 mt-1">
                +12% vs mois dernier
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Dépenses (Mois)
              </p>
              <p className="text-3xl font-display font-bold text-red-400">
                32 100 DH
              </p>
              <p className="text-[10px] text-gray-500 mt-1">
                +5% vs mois dernier
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Bénéfice Net
              </p>
              <p className="text-3xl font-display font-bold text-white">
                93 300 DH
              </p>
              <p className="text-[10px] text-gray-500 mt-1">Marge : 74%</p>
            </div>
          </div>

          {/* Onglets */}
          <div className="flex gap-2 mb-6 border-b border-white/10 pb-2 overflow-x-auto">
            {["Factures", "Paiements", "Cautions", "Dépenses"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${activeTab === tab ? "text-urja-red border-b-2 border-urja-red" : "text-gray-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Contenu : Factures */}
          {activeTab === "Factures" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">N° Facture</th>
                    <th className="px-6 py-4 font-bold">Client</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Montant TTC</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                    <th className="px-6 py-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    {
                      id: "FAC-2024-012",
                      client: "Jean Dupont",
                      date: "24 Avril 2024",
                      amount: "7 500 DH",
                      status: "Payée",
                    },
                    {
                      id: "FAC-2024-013",
                      client: "Marie Martin",
                      date: "26 Avril 2024",
                      amount: "4 800 DH",
                      status: "En attente",
                    },
                    {
                      id: "FAC-2024-014",
                      client: "Paul Bernard",
                      date: "27 Avril 2024",
                      amount: "9 000 DH",
                      status: "Impayée",
                    },
                    {
                      id: "FAC-2024-015",
                      client: "Sophie Leroy",
                      date: "20 Avril 2024",
                      amount: "3 000 DH",
                      status: "Payée",
                    },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-xs">{row.id}</td>
                      <td className="px-6 py-4 text-white font-medium">
                        {row.client}
                      </td>
                      <td className="px-6 py-4 text-gray-400">{row.date}</td>
                      <td className="px-6 py-4 font-bold">{row.amount}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                            row.status === "Payée"
                              ? "bg-green-500/10 text-green-400 border-green-500/20"
                              : row.status === "Impayée"
                                ? "bg-red-500/10 text-red-400 border-red-500/20"
                                : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-urja-red hover:text-white transition flex items-center gap-2 justify-end ml-auto text-[10px] font-bold uppercase tracking-widest">
                          <DownloadIcon /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Contenu : Paiements */}
          {activeTab === "Paiements" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">ID Paiement</th>
                    <th className="px-6 py-4 font-bold">Facture liée</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Méthode</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    {
                      id: "PAY-001",
                      invoice: "FAC-2024-012",
                      date: "24 Avril 2024",
                      method: "Carte Bancaire",
                      amount: "7 500 DH",
                      status: "Validé",
                    },
                    {
                      id: "PAY-002",
                      invoice: "FAC-2024-015",
                      date: "20 Avril 2024",
                      method: "Espèces",
                      amount: "3 000 DH",
                      status: "Validé",
                    },
                    {
                      id: "PAY-003",
                      invoice: "FAC-2024-011",
                      date: "15 Avril 2024",
                      method: "Virement",
                      amount: "5 200 DH",
                      status: "Validé",
                    },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-xs">{row.id}</td>
                      <td className="px-6 py-4 text-gray-400 font-mono text-xs">
                        {row.invoice}
                      </td>
                      <td className="px-6 py-4 text-gray-400">{row.date}</td>
                      <td className="px-6 py-4 text-gray-300">{row.method}</td>
                      <td className="px-6 py-4 font-bold text-white">
                        {row.amount}
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1.5 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                          <CheckCircle /> {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Contenu : Cautions */}
          {activeTab === "Cautions" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">Client</th>
                    <th className="px-6 py-4 font-bold">Véhicule</th>
                    <th className="px-6 py-4 font-bold">Montant bloqué</th>
                    <th className="px-6 py-4 font-bold">Date de blocage</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                    <th className="px-6 py-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    {
                      client: "Jean Dupont",
                      car: "Audi RS6",
                      amount: "5 000 DH",
                      date: "24 Avril 2024",
                      status: "Bloquée",
                    },
                    {
                      client: "Paul Bernard",
                      car: "Range Rover",
                      amount: "6 000 DH",
                      date: "27 Avril 2024",
                      status: "Bloquée",
                    },
                    {
                      client: "Sophie Leroy",
                      car: "BMW X5",
                      amount: "4 500 DH",
                      date: "20 Avril 2024",
                      status: "Rendue",
                    },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 text-white font-medium">
                        {row.client}
                      </td>
                      <td className="px-6 py-4 text-gray-400">{row.car}</td>
                      <td className="px-6 py-4 font-bold text-white">
                        {row.amount}
                      </td>
                      <td className="px-6 py-4 text-gray-400">{row.date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                            row.status === "Bloquée"
                              ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                              : "bg-green-500/10 text-green-400 border-green-500/20"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {row.status === "Bloquée" && (
                          <button className="text-urja-red hover:text-white transition text-[10px] font-bold uppercase tracking-widest">
                            Rendre la caution
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Contenu : Dépenses */}
          {activeTab === "Dépenses" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">Catégorie</th>
                    <th className="px-6 py-4 font-bold">Description</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    {
                      cat: "Carburant",
                      desc: "Plein Audi RS6",
                      date: "24 Avril 2024",
                      amount: "800 DH",
                      status: "Payé",
                    },
                    {
                      cat: "Réparation",
                      desc: "Plaquettes de frein Audi RS6",
                      date: "20 Avril 2024",
                      amount: "3 500 DH",
                      status: "Payé",
                    },
                    {
                      cat: "Salaires",
                      desc: "Salaire Agent Agence",
                      date: "01 Avril 2024",
                      amount: "6 000 DH",
                      status: "Payé",
                    },
                    {
                      cat: "Lavage",
                      desc: "Nettoyage complet flotte",
                      date: "15 Avril 2024",
                      amount: "1 200 DH",
                      status: "Payé",
                    },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <span className="bg-white/10 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-gray-300">
                          {row.cat}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white">{row.desc}</td>
                      <td className="px-6 py-4 text-gray-400">{row.date}</td>
                      <td className="px-6 py-4 font-bold text-red-400">
                        - {row.amount}
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1.5 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                          <CheckCircle /> {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
