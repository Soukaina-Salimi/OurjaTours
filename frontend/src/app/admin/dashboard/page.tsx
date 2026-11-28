"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// --- ICONES (Garde toutes tes icônes existantes) ---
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
const AlertTriangle = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" x2="12" y1="9" y2="13" />
    <line x1="12" x2="12.01" y1="17" y2="17" />
  </svg>
);
const ArrowUpRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M7 17L17 7M17 7H7M17 7V17"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function AdminDashboard() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion");
        return;
      }

      try {
        const res = await fetch("/api/admin/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const json = await res.json();
        if (json.success) setData(json.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");
    try {
      if (token)
        await fetch("/api/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
    } catch (error) {
      console.error(error);
    } finally {
      localStorage.clear();
      window.location.href = "/connexion";
    }
  };

  // Formatage d'heure
  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center font-bold text-xl animate-pulse">
        Chargement du tableau de bord...
      </div>
    );
  }

  return (
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col">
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Tableau de bord" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-600 transition-all mt-1"
            >
              <LogOut /> Déconnexion
            </button>
          </div>
        </aside>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">Tableau de bord</h1>
              <p className="text-gray-400 text-sm font-light">
                Vue d'ensemble de votre activité.
              </p>
            </div>
          </div>

          {/* --- KPI CARDS (Dynamiques) --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                Voitures disponibles
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-green-400">
                  {data.kpis.available}
                </span>
                <span className="text-xs text-gray-500">
                  / {data.kpis.total_vehicles}
                </span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                Voitures louées
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-red-600">
                  {data.kpis.rented}
                </span>
                <span className="text-xs text-gray-500">
                  / {data.kpis.total_vehicles}
                </span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                Revenus du mois
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">
                  {data.kpis.monthly_revenue}
                </span>
                <span className="text-xs text-gray-500">MAD</span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                Événements aujourd'hui
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">
                  {data.today_events.pickups.length +
                    data.today_events.returns.length}
                </span>
                <span className="text-xs text-gray-500">départs / retours</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Alertes Dynamiques */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <AlertTriangle /> Alertes & Tâches
                </h2>
                <div className="space-y-3">
                  {data.alerts.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">
                      Tout est à jour, aucune alerte !
                    </p>
                  ) : (
                    data.alerts.map((alert: any, i: number) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-2 h-2 rounded-full ${alert.severity === "danger" ? "bg-red-500" : alert.severity === "warning" ? "bg-yellow-500" : "bg-blue-500"}`}
                          ></span>
                          <p className="text-sm text-gray-300">
                            {alert.message}
                          </p>
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 bg-white/5 px-2 py-1 rounded">
                          {alert.type}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Départs & Retours du jour (Dynamique) */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <h2 className="text-lg font-bold">
                    Départs & Retours du jour
                  </h2>
                  <Link
                    href="/admin/contrats"
                    className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-white transition"
                  >
                    Gérer
                  </Link>
                </div>
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400">
                    <tr>
                      <th className="px-6 py-3 font-bold">Client</th>
                      <th className="px-6 py-3 font-bold">Véhicule</th>
                      <th className="px-6 py-3 font-bold">Type</th>
                      <th className="px-6 py-3 font-bold">Heure</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {/* Départs */}
                    {data.today_events.pickups.map((res: any) => (
                      <tr
                        key={`pickup-${res.id}`}
                        className="hover:bg-white/5 transition"
                      >
                        <td className="px-6 py-4 font-medium">
                          {res.driver_first_name} {res.driver_last_name}
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {res.vehicle?.brand} {res.vehicle?.model}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-blue-500/10 text-blue-400">
                            Départ
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono">
                          {formatTime(res.start_date)}
                        </td>
                      </tr>
                    ))}
                    {/* Retours */}
                    {data.today_events.returns.map((res: any) => (
                      <tr
                        key={`return-${res.id}`}
                        className="hover:bg-white/5 transition"
                      >
                        <td className="px-6 py-4 font-medium">
                          {res.driver_first_name} {res.driver_last_name}
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {res.vehicle?.brand} {res.vehicle?.model}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-green-500/10 text-green-400">
                            Retour
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono">
                          {formatTime(res.end_date)}
                        </td>
                      </tr>
                    ))}
                    {data.today_events.pickups.length === 0 &&
                      data.today_events.returns.length === 0 && (
                        <tr>
                          <td
                            colSpan={4}
                            className="text-center py-6 text-gray-500"
                          >
                            Aucun départ ou retour prévu aujourd'hui.
                          </td>
                        </tr>
                      )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Calendrier / Raccourcis (Droite) */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 h-full flex flex-col">
                <h2 className="text-lg font-bold mb-4">Actions Rapides</h2>
                <div className="space-y-3 flex-1">
                  <Link
                    href="/admin/vehicules/ajouter"
                    className="block p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                  >
                    <p className="text-sm font-bold text-white">
                      Ajouter un véhicule
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Enregistrer une nouvelle voiture dans la flotte.
                    </p>
                  </Link>
                  <Link
                    href="/admin/contrats"
                    className="block p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                  >
                    <p className="text-sm font-bold text-white">
                      Valider un départ
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Imprimer le contrat et remettre les clés.
                    </p>
                  </Link>
                  <Link
                    href="/admin/maintenance"
                    className="block p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                  >
                    <p className="text-sm font-bold text-white">
                      Nouvelle intervention
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Planifier une maintenance ou réparation.
                    </p>
                  </Link>
                  <Link
                    href="/admin/finance"
                    className="block p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                  >
                    <p className="text-sm font-bold text-white">
                      Encaisser un paiement
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Générer une facture ou enregistrer un règlement.
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
