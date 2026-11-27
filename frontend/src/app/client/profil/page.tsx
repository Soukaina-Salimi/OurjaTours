"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

// --- ICONES --- (Réutiliser)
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
const UploadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

export default function ProfilPage() {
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Mon Profil" ? "bg-urja-red text-white shadow-lg shadow-urja-red/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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
              Mon Profil
            </h1>
            <p className="text-gray-400 text-sm font-light">
              Gérez vos informations personnelles et vos documents.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Infos Personnelles (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
                <h2 className="font-display text-xl font-medium mb-6">
                  Informations Personnelles
                </h2>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Prénom
                      </label>
                      <input
                        type="text"
                        defaultValue="Jean"
                        className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Nom
                      </label>
                      <input
                        type="text"
                        defaultValue="Dupont"
                        className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue="jean.dupont@exemple.com"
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
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Adresse
                    </label>
                    <input
                      type="text"
                      defaultValue="Avenue Hassan II, Agadir"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                    />
                  </div>
                  <button
                    type="button"
                    className="bg-white text-urja-black px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all mt-2"
                  >
                    Enregistrer les modifications
                  </button>
                </form>
              </div>
            </div>

            {/* Documents (1 col) */}
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h2 className="font-display text-xl font-medium mb-4">
                  Documents
                </h2>
                <div className="space-y-4">
                  <div className="border border-dashed border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-urja-red hover:bg-white/5 transition">
                    <div className="text-urja-red flex justify-center mb-2">
                      <UploadIcon />
                    </div>
                    <p className="text-xs font-bold text-white mb-1">
                      Permis de conduire
                    </p>
                    <p className="text-[10px] text-gray-500">
                      Format JPG, PNG ou PDF (Max 5MB)
                    </p>
                  </div>
                  <div className="border border-dashed border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-urja-red hover:bg-white/5 transition">
                    <div className="text-urja-red flex justify-center mb-2">
                      <UploadIcon />
                    </div>
                    <p className="text-xs font-bold text-white mb-1">
                      Carte d'identité (CIN)
                    </p>
                    <p className="text-[10px] text-gray-500">
                      Format JPG, PNG ou PDF (Max 5MB)
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 mt-4 text-center">
                  Vos documents sont sécurisés et chiffrés.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
