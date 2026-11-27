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
const MailIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default function ClientHistoryClient({ id }: { id: string }) {
  const router = useRouter();
  const [client, setClient] = useState<any>(null);
  const [reservations, setReservations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion");
        return;
      }

      try {
        const res = await fetch(`/api/admin/clients/${id}/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const data = await res.json();

        if (data.success) {
          setClient(data.data.client);
          setReservations(data.data.reservations);
        }
      } catch (err) {
        console.error("Erreur", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchHistory();
  }, [id, router]);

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

  // Formatage des dates
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
        Chargement de l'historique...
      </div>
    );
  }

  if (!client) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
        Client introuvable.
      </div>
    );
  }

  return (
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[200px]"></div>
      </div>

      {/* NAVBAR */}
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

      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* SIDEBAR */}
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Clients" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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

        {/* CONTENU PRINCIPAL */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <Link
            href="/admin/clients"
            className="inline-flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition mb-6"
          >
            <ArrowLeft /> Retour aux clients
          </Link>

          {/* Fiche Client */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 mb-8 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center text-red-500 font-bold text-3xl">
              {client.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">
                {client.name}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <MailIcon /> {client.email}
                </span>
                <span className="flex items-center gap-2">
                  <PhoneIcon /> {client.phone || "Non renseigné"}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarIcon /> Membre depuis le{" "}
                  {formatDate(client.created_at)}
                </span>
              </div>
            </div>
            <div className="bg-black/30 p-4 rounded-xl border border-white/10 text-center">
              <p className="text-3xl font-bold text-red-500">
                {reservations.length}
              </p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
                Locations
              </p>
            </div>
          </div>

          {/* Historique des réservations */}
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-6 h-[2px] bg-red-600"></span> Historique des
            réservations
          </h2>

          {reservations.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-gray-400">
                Ce client n'a pas encore effectué de réservation.
              </p>
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold">ID Résa</th>
                      <th className="px-6 py-4 font-bold">Véhicule</th>
                      <th className="px-6 py-4 font-bold">Dates</th>
                      <th className="px-6 py-4 font-bold">Total</th>
                      <th className="px-6 py-4 font-bold">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {reservations.map((res) => (
                      <tr key={res.id} className="hover:bg-white/5 transition">
                        <td className="px-6 py-4 font-mono text-xs text-gray-500">
                          RES-{res.id.toString().padStart(4, "0")}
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
                        <td className="px-6 py-4 font-bold text-white">
                          {res.total_price} MAD
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                              res.status === "confirmed"
                                ? "bg-green-500/10 text-green-400 border-green-500/20"
                                : res.status === "in_progress"
                                  ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                  : res.status === "completed"
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                    : res.status === "cancelled"
                                      ? "bg-gray-500/10 text-gray-400 border-gray-500/20"
                                      : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                            }`}
                          >
                            {res.status === "pending"
                              ? "En attente"
                              : res.status === "confirmed"
                                ? "Confirmée"
                                : res.status === "in_progress"
                                  ? "En cours"
                                  : res.status === "completed"
                                    ? "Terminée"
                                    : res.status === "cancelled"
                                      ? "Annulée"
                                      : res.status}
                          </span>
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
