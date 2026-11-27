"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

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
const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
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
const EyeIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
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
const XIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="18" x2="6" y1="6" y2="18" />
    <line x1="6" x2="18" y1="6" y2="18" />
  </svg>
);
const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="18" x2="6" y1="6" y2="18" />
    <line x1="6" x2="18" y1="6" y2="18" />
  </svg>
);

export default function AdminReservationsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("Toutes");
  const [searchTerm, setSearchTerm] = useState("");
  const [reservations, setReservations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // État pour la Modal du contrat
  const [selectedReservation, setSelectedReservation] = useState<any>(null);

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");
    try {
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
      console.error(error);
    } finally {
      localStorage.clear();
      window.location.href = "/connexion";
    }
  };

  // --- CONFIRMER UNE RÉSERVATION ---
  const handleConfirmReservation = async (id: number) => {
    if (
      !window.confirm(
        "Confirmer cette réservation ? Le véhicule sera marqué comme 'Loué'.",
      )
    )
      return;
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(`/api/admin/reservations/${id}/confirm`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      if (res.ok) {
        window.location.reload();
      } else {
        alert("Erreur.");
      }
    } catch (err) {
      alert("Erreur serveur.");
    }
  };

  // --- ANNULER UNE RÉSERVATION ---
  const handleCancelReservation = async (id: number) => {
    if (!window.confirm("Annuler cette réservation ? Le véhicule sera libéré."))
      return;
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(`/api/admin/reservations/${id}/cancel`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      if (res.ok) {
        window.location.reload();
      } else {
        alert("Erreur.");
      }
    } catch (err) {
      alert("Erreur serveur.");
    }
  };

  useEffect(() => {
    const fetchReservations = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion");
        return;
      }
      try {
        const res = await fetch("/api/admin/reservations", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const data = await res.json();
        if (data.success) {
          setReservations(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReservations();
  }, [router]);

  // --- TRADUCTION DES STATUTS ---
  const getStatusLabel = (status: string) => {
    if (status === "pending") return "En attente";
    if (status === "confirmed") return "Confirmée";
    if (status === "in_progress") return "En cours";
    if (status === "completed") return "Terminée";
    if (status === "cancelled") return "Annulée";
    return status;
  };
  const filteredReservations = reservations.filter((res) => {
    const statusLabel = getStatusLabel(res.status);
    const matchesFilter = filter === "Toutes" || statusLabel === filter;
    const clientName = res.user ? `${res.user.name}` : "Client inconnu";
    const carName = res.vehicle
      ? `${res.vehicle.brand} ${res.vehicle.model}`
      : "Voiture inconnue";
    const matchesSearch =
      clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.id.toString().includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  return (
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[200px]"></div>
      </div>

      <nav className="flex-shrink-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-10 w-auto object-contain brightness-0 invert"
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

      <div className="flex flex-1 overflow-hidden relative z-10">
        <aside className="w-64 flex-shrink-0 border-r border-white/5 bg-[#050505]/40 hidden lg:flex flex-col h-[calc(100vh-4rem)]">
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Réservations" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {item.icon} {item.name}
              </Link>
            ))}
          </div>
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

        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                Gestion des Réservations
              </h1>
              <p className="text-gray-400 text-sm font-light">
                Suivez et gérez le cycle de vie des locations.
              </p>
            </div>
          </div>

          {/* Recherche et Filtres */}
          <div className="flex flex-col xl:flex-row gap-4 mb-6">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex-1 max-w-md focus-within:border-red-600 transition">
              <SearchIcon />
              <input
                type="text"
                placeholder="Rechercher un client, une voiture..."
                className="bg-transparent outline-none text-sm text-white ml-3 w-full placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* 👇 C'EST ICI QU'ON AJOUTE LES NOUVEAUX STATUTS 👇 */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {[
                "Toutes",
                "En attente",
                "Confirmée",
                "En cours",
                "Terminée",
                "Annulée",
              ].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${filter === f ? "bg-red-600 text-white" : "bg-white/5 text-gray-400 hover:text-white"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="text-center text-gray-500 py-20">
              Chargement des réservations...
            </div>
          ) : filteredReservations.length === 0 ? (
            <div className="text-center text-gray-500 py-20 bg-white/5 rounded-2xl border border-white/10">
              Aucune réservation trouvée.
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold">ID / Client</th>
                      <th className="px-6 py-4 font-bold">Véhicule</th>
                      <th className="px-6 py-4 font-bold">Dates</th>
                      <th className="px-6 py-4 font-bold">Total</th>
                      <th className="px-6 py-4 font-bold">Statut</th>
                      <th className="px-6 py-4 font-bold text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredReservations.map((res) => (
                      <tr
                        key={res.id}
                        className="hover:bg-white/5 transition group"
                      >
                        <td className="px-6 py-4">
                          <p className="font-mono text-xs text-gray-500 mb-1">
                            RES-{res.id.toString().padStart(4, "0")}
                          </p>
                          <p className="font-medium text-white">
                            {res.driver_first_name} {res.driver_last_name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {res.driver_phone}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-white">
                            {res.vehicle
                              ? `${res.vehicle.brand} ${res.vehicle.model}`
                              : "N/A"}
                          </p>
                          <p className="text-xs font-mono text-gray-500">
                            {res.vehicle?.registration_number}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-xs">
                          <div className="flex flex-col gap-1">
                            <span className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{" "}
                              {formatDate(res.start_date)}
                            </span>
                            <span className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>{" "}
                              {formatDate(res.end_date)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-white">
                            {res.total_price} MAD
                          </p>
                          <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">
                            En attente
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${res.status === "confirmed" ? "bg-green-500/10 text-green-400 border-green-500/20" : res.status === "cancelled" ? "bg-gray-500/10 text-gray-400 border-gray-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}
                          >
                            {getStatusLabel(res.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition">
                            {/* BOUTON VOIR CONTRAT */}
                            <button
                              onClick={() => setSelectedReservation(res)}
                              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition"
                              title="Voir les détails"
                            >
                              <EyeIcon />
                            </button>

                            {/* BOUTON CONFIRMER (Masqué si déjà confirmé ou annulé) */}
                            {res.status === "pending" && (
                              <button
                                onClick={() => handleConfirmReservation(res.id)}
                                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-green-400 hover:border-green-400 transition"
                                title="Confirmer"
                              >
                                <CheckIcon />
                              </button>
                            )}

                            {/* BOUTON ANNULER (Masqué si déjà annulé) */}
                            {res.status !== "cancelled" && (
                              <button
                                onClick={() => handleCancelReservation(res.id)}
                                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-red-600 hover:border-red-600 transition"
                                title="Annuler"
                              >
                                <XIcon />
                              </button>
                            )}
                          </div>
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

      {/* ================= MODAL : DÉTAILS DU CONTRAT ================= */}
      {selectedReservation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            {/* En-tête Modal */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#050505]/50">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FileTextIcon /> Détails de la réservation
                </h2>
                <p className="text-xs text-gray-400 font-mono mt-1">
                  RES-{selectedReservation.id.toString().padStart(4, "0")}
                </p>
              </div>
              <button
                onClick={() => setSelectedReservation(null)}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Corps Modal */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Statut */}
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                <span className="text-sm text-gray-400">Statut actuel</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${selectedReservation.status === "confirmed" ? "bg-green-500/20 text-green-400" : selectedReservation.status === "cancelled" ? "bg-gray-500/20 text-gray-400" : "bg-yellow-500/20 text-yellow-400"}`}
                >
                  {getStatusLabel(selectedReservation.status)}
                </span>
              </div>

              {/* Infos Client */}
              <div>
                <h3 className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-3">
                  Informations du conducteur
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Nom complet</p>
                    <p className="font-medium text-white">
                      {selectedReservation.driver_first_name}{" "}
                      {selectedReservation.driver_last_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Téléphone</p>
                    <p className="font-medium text-white">
                      {selectedReservation.driver_phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Email</p>
                    <p className="font-medium text-white">
                      {selectedReservation.driver_email}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">N° Permis</p>
                    <p className="font-mono text-white">
                      {selectedReservation.driver_license}
                    </p>
                  </div>
                </div>
              </div>

              {/* Infos Véhicule */}
              <div>
                <h3 className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-3">
                  Détails du véhicule
                </h3>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <img
                    src={selectedReservation.vehicle?.image_url}
                    className="w-20 h-14 object-cover rounded-lg bg-black"
                  />
                  <div>
                    <p className="font-bold text-white">
                      {selectedReservation.vehicle?.brand}{" "}
                      {selectedReservation.vehicle?.model}
                    </p>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      {selectedReservation.vehicle?.registration_number}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dates & Prix */}
              <div>
                <h3 className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-3">
                  Période & Tarification
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm bg-white/5 p-4 rounded-xl border border-white/10">
                  <div>
                    <p className="text-gray-500 text-xs">Date de départ</p>
                    <p className="font-medium text-white">
                      {formatDate(selectedReservation.start_date)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Date de retour</p>
                    <p className="font-medium text-white">
                      {formatDate(selectedReservation.end_date)}
                    </p>
                  </div>
                  <div className="col-span-2 pt-3 border-t border-white/10 flex justify-between items-center mt-2">
                    <span className="text-gray-400 font-bold">
                      Total à payer
                    </span>
                    <span className="text-2xl font-black text-red-500">
                      {selectedReservation.total_price} MAD
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pied Modal (Actions) */}
            <div className="p-6 border-t border-white/10 bg-[#050505]/50 flex justify-end gap-3">
              <button
                onClick={() => setSelectedReservation(null)}
                className="px-6 py-2.5 rounded-xl font-bold text-sm text-gray-400 hover:text-white hover:bg-white/5 transition"
              >
                Fermer
              </button>
              <button className="px-6 py-2.5 rounded-xl font-bold text-sm text-black bg-white hover:bg-gray-200 transition">
                Télécharger en PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
