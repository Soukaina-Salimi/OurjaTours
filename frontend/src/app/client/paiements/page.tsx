"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

// --- ICONES --- (Réutiliser les icônes précédentes + CreditCard, Download, Plus)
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

export default function PaiementsPage() {
  const transactions = [
    {
      id: "TRX-001",
      date: "24 Avril 2024",
      desc: "Location Audi RS6",
      amount: "7500 DH",
      status: "Payé",
    },
    {
      id: "TRX-002",
      date: "12 Dec 2023",
      desc: "Location Range Rover",
      amount: "3200 DH",
      status: "Payé",
    },
    {
      id: "TRX-003",
      date: "05 Juil 2023",
      desc: "Location BMW X5",
      amount: "4500 DH",
      status: "Remboursé",
    },
  ];

  return (
    <main className="min-h-screen bg-urja-black text-white font-sans selection:bg-urja-red selection:text-white">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-urja-red/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>
      <Navbar />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row gap-8">
        {/* Sidebar (identique) */}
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Paiements" ? "bg-urja-red text-white shadow-lg shadow-urja-red/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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

        {/* Contenu */}
        <div className="flex-1">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-medium mb-1">
              Paiements & Factures
            </h1>
            <p className="text-gray-400 text-sm font-light">
              Gérez vos moyens de paiement et téléchargez vos reçus.
            </p>
          </div>

          {/* Cartes Bancaires */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">
              Moyens de paiement
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-urja-red to-red-900 rounded-2xl p-6 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <CreditCard />
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-1 rounded">
                    Visa
                  </span>
                </div>
                <p className="text-xl font-mono tracking-widest mb-4 relative z-10">
                  •••• •••• •••• 4242
                </p>
                <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-80 relative z-10">
                  <span>Jean Dupont</span>
                  <span>12/26</span>
                </div>
              </div>
              <button className="border border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center p-6 text-gray-400 hover:text-white hover:border-urja-red hover:bg-white/5 transition min-h-[160px]">
                <span className="text-2xl mb-2">+</span>
                <span className="text-xs font-bold uppercase tracking-widest">
                  Ajouter une carte
                </span>
              </button>
            </div>
          </div>

          {/* Historique des Transactions */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-300 mb-4">
              Historique des transactions
            </h2>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400">
                  <tr>
                    <th className="px-6 py-4 font-bold">N° Transaction</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Description</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                    <th className="px-6 py-4 font-bold">Facture</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {transactions.map((tx, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-medium">{tx.id}</td>
                      <td className="px-6 py-4 text-gray-400">{tx.date}</td>
                      <td className="px-6 py-4">{tx.desc}</td>
                      <td className="px-6 py-4 font-bold">{tx.amount}</td>
                      <td className="px-6 py-4">
                        <button className="flex items-center gap-2 text-urja-red hover:text-white transition text-[10px] font-bold uppercase tracking-widest">
                          <DownloadIcon /> PDF
                        </button>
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
