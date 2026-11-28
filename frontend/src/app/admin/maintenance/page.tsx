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
const AlertIcon = () => (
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
const ClockIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const PlayIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export default function AdminMaintenancePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Interventions");
  const [filter, setFilter] = useState("Toutes");

  const [orders, setOrders] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]); // Pour la modal
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rules, setRules] = useState<any[]>([]);
  // En haut de ton composant AdminMaintenancePage
  const [alerts, setAlerts] = useState<any[]>([]);
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const fetchData = async () => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/connexion");
      return;
    }

    try {
      // 1. Charger les ordres de travail
      const resOrders = await fetch("/api/admin/work-orders", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const dataOrders = await resOrders.json();
      if (dataOrders.success) setOrders(dataOrders.data);

      // 2. Charger les véhicules pour la modal
      const resVehicles = await fetch("/api/vehicles", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const dataVehicles = await resVehicles.json();
      if (dataVehicles.success) {
        // On garde seulement les véhicules qui ne sont pas déjà en maintenance
        setVehicles(
          dataVehicles.data.filter((v: any) => v.status !== "maintenance"),
        );
      }

      // 3. Charger les règles
      const resRules = await fetch("/api/admin/maintenance-rules", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const dataRules = await resRules.json();
      if (dataRules.success) setRules(dataRules.data);

      // 4. Charger les alertes
      const resAlerts = await fetch("/api/admin/maintenance-alerts", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const dataAlerts = await resAlerts.json();
      if (dataAlerts.success) setAlerts(dataAlerts.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [router]);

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

  // --- CHANGER LE STATUT D'UN ORDRE ---
  const handleUpdateStatus = async (id: number, newStatus: string) => {
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(`/api/admin/work-orders/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        // On recharge les données pour voir le changement
        fetchData();
      } else {
        alert("Erreur de mise à jour");
      }
    } catch (err) {
      alert("Erreur serveur");
    }
  };

  // Traduction des statuts pour l'interface
  const getStatusLabel = (status: string) => {
    if (status === "planned") return "Planifié";
    if (status === "in_progress") return "En cours";
    if (status === "completed") return "Terminé";
    return status;
  };

  // Filtrage
  const filteredInterventions = orders.filter((order) => {
    if (filter === "Toutes") return true;
    return getStatusLabel(order.status) === filter;
  });

  // Données statiques du plan de maintenance (à connecter plus tard)
  const maintenancePlan = [
    {
      car: "Audi RS6",
      plate: "AA-123-BB",
      lastKm: "45 200",
      nextKm: "55 000",
      task: "Vidange moteur",
      alert: "Dans 9 800 km",
    },
    {
      car: "Range Rover Evoque",
      plate: "EE-789-FF",
      lastKm: "62 000",
      nextKm: "70 000",
      task: "Changement courroie",
      alert: "Urgent",
    },
  ];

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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Maintenance" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                Maintenance & Entretien
              </h1>
              <p className="text-gray-400 text-sm font-light">
                Gérez les réparations et l'entretien préventif de votre flotte.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-600/20"
            >
              <PlusIcon /> Nouvel Ordre de Travail
            </button>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Coût total (Mois)
              </p>
              <p className="text-3xl font-bold text-white">
                {orders.reduce((acc, curr) => acc + Number(curr.cost), 0)} DH
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Véhicules en maintenance
              </p>
              <p className="text-3xl font-bold text-red-600">
                {orders.filter((o) => o.status === "in_progress").length}
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Ordres en attente
              </p>
              <p className="text-3xl font-bold text-yellow-400">
                {orders.filter((o) => o.status === "planned").length}
              </p>
            </div>
          </div>

          <div className="flex gap-2 mb-6 border-b border-white/10 pb-2">
            {["Interventions", "Plan de Maintenance"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition ${activeTab === tab ? "text-red-600 border-b-2 border-red-600" : "text-gray-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Interventions" && (
            <div>
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {["Toutes", "En cours", "Planifié", "Terminé"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition ${filter === f ? "bg-red-600 text-white" : "bg-white/5 text-gray-400 hover:text-white"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {isLoading ? (
                <div className="text-center py-10">Chargement...</div>
              ) : filteredInterventions.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10 text-gray-500">
                  Aucun ordre de travail trouvé.
                </div>
              ) : (
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                      <tr>
                        <th className="px-6 py-4 font-bold">
                          N° OT / Véhicule
                        </th>
                        <th className="px-6 py-4 font-bold">Intervention</th>
                        <th className="px-6 py-4 font-bold">Date prévue</th>
                        <th className="px-6 py-4 font-bold">Coût</th>
                        <th className="px-6 py-4 font-bold">Statut</th>
                        <th className="px-6 py-4 font-bold text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredInterventions.map((row) => (
                        <tr
                          key={row.id}
                          className="hover:bg-white/5 transition group"
                        >
                          <td className="px-6 py-4">
                            <p className="font-mono text-xs text-gray-500 mb-1">
                              {row.reference}
                            </p>
                            <p className="font-medium text-white">
                              {row.vehicle?.brand} {row.vehicle?.model}
                            </p>
                            <p className="text-xs font-mono text-gray-500">
                              {row.vehicle?.registration_number}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {row.type}
                          </td>
                          <td className="px-6 py-4 text-gray-400">
                            {new Date(row.scheduled_date).toLocaleDateString(
                              "fr-FR",
                            )}
                          </td>
                          <td className="px-6 py-4 font-bold text-white">
                            {row.cost} MAD
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                                row.status === "in_progress"
                                  ? "bg-red-600/10 text-red-500 border-red-600/20"
                                  : row.status === "planned"
                                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                    : "bg-green-500/10 text-green-400 border-green-500/20"
                              }`}
                            >
                              {row.status === "in_progress" ? (
                                <ClockIcon />
                              ) : row.status === "planned" ? (
                                <AlertIcon />
                              ) : (
                                <CheckIcon />
                              )}
                              {getStatusLabel(row.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition">
                              {/* Démarrer l'intervention (si planifié) */}
                              {row.status === "planned" && (
                                <button
                                  onClick={() =>
                                    handleUpdateStatus(row.id, "in_progress")
                                  }
                                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition"
                                  title="Démarrer"
                                >
                                  <PlayIcon />
                                </button>
                              )}
                              {/* Clôturer l'intervention (si en cours) */}
                              {row.status === "in_progress" && (
                                <button
                                  onClick={() =>
                                    handleUpdateStatus(row.id, "completed")
                                  }
                                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-green-400 hover:border-green-400 transition"
                                  title="Clôturer (Libérer le véhicule)"
                                >
                                  <CheckIcon />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "Plan de Maintenance" && (
            <div className="space-y-6">
              {/* SECTION : ALERTES IMMINENTES */}
              <div className="bg-white/5 backdrop-blur-lg border border-yellow-500/20 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <h2 className="text-lg font-bold text-yellow-400 flex items-center gap-2">
                    <AlertIcon /> Alertes préventives
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Véhicules approchant d'une échéance d'entretien.
                  </p>
                </div>
                {alerts.length === 0 ? (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    Aucune alerte pour le moment. Tout est à jour !
                  </div>
                ) : (
                  <div className="divide-y divide-white/5">
                    {alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 hover:bg-white/5 transition"
                      >
                        <div>
                          <p className="font-bold text-white text-sm">
                            {alert.vehicle_name}{" "}
                            <span className="font-mono text-xs text-gray-500">
                              ({alert.plate})
                            </span>
                          </p>
                          <p className="text-xs text-red-400 mt-1">
                            {alert.rule_name} requis à {alert.next_threshold} km
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="bg-yellow-500/10 text-yellow-400 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest border border-yellow-500/20">
                            Il reste {alert.km_left} km
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION : CONFIGURATION DES RÈGLES */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold">
                      Règles d'entretien préventif
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Configurez les alertes de maintenance en fonction du
                      kilométrage.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsRuleModalOpen(true)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition"
                  >
                    + Nouvelle règle
                  </button>
                </div>
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold">Tâche</th>
                      <th className="px-6 py-4 font-bold">Cible</th>
                      <th className="px-6 py-4 font-bold">Intervalle</th>
                      <th className="px-6 py-4 font-bold">Seuil d'alerte</th>
                      <th className="px-6 py-4 font-bold text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {rules.map((rule) => (
                      <tr key={rule.id} className="hover:bg-white/5 transition">
                        <td className="px-6 py-4 font-medium text-white">
                          {rule.name}
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {rule.category
                            ? `Catégorie : ${rule.category}`
                            : "Tous les véhicules"}
                        </td>
                        <td className="px-6 py-4 text-gray-400 font-mono">
                          Tous les {rule.interval_km} km
                        </td>
                        <td className="px-6 py-4 text-gray-400 font-mono">
                          À {rule.alert_threshold_km} km
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={async () => {
                              if (confirm("Supprimer cette règle ?")) {
                                const token =
                                  localStorage.getItem("auth_token");
                                await fetch(
                                  `/api/admin/maintenance-rules/${rule.id}`,
                                  {
                                    method: "DELETE",
                                    headers: {
                                      Authorization: `Bearer ${token}`,
                                    },
                                  },
                                );
                                fetchData();
                              }
                            }}
                            className="text-red-500 hover:text-red-400 text-xs font-bold uppercase"
                          >
                            Supprimer
                          </button>
                        </td>
                      </tr>
                    ))}
                    {rules.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="text-center py-6 text-gray-500"
                        >
                          Aucune règle configurée.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL NOUVEL ORDRE DE TRAVAIL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">Nouvel Ordre de Travail</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form
              className="p-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const token = localStorage.getItem("auth_token");

                const payload = {
                  vehicle_id: formData.get("vehicle_id"),
                  type: formData.get("type"),
                  scheduled_date: formData.get("scheduled_date"),
                  cost: formData.get("cost"),
                  description: formData.get("description"),
                };

                const res = await fetch("/api/admin/work-orders", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify(payload),
                });

                if (res.ok) {
                  setIsModalOpen(false);
                  fetchData(); // Recharger la liste sans rafraichir la page
                } else {
                  alert("Erreur lors de la création");
                }
              }}
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Véhicule à immobiliser
                </label>
                <select
                  required
                  name="vehicle_id"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="">Sélectionnez un véhicule</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.brand} {v.model} ({v.registration_number})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Type d'intervention
                </label>
                <select
                  name="type"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="Vidange">Vidange</option>
                  <option value="Freins">Freins</option>
                  <option value="Révision">Révision</option>
                  <option value="Pneus">Pneus</option>
                  <option value="Carrosserie">Carrosserie</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Date prévue
                  </label>
                  <input
                    required
                    name="scheduled_date"
                    type="date"
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Coût estimé (MAD)
                  </label>
                  <input
                    required
                    name="cost"
                    type="number"
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={2}
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                  placeholder="Détails de la panne..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl mt-4 hover:bg-red-700 transition"
              >
                Créer l'ordre (Immobiliser le véhicule)
              </button>
            </form>
          </div>
        </div>
      )}
      {/* MODAL NOUVELLE RÈGLE DE MAINTENANCE */}
      {isRuleModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">Nouvelle règle d'entretien</h2>
              <button
                onClick={() => setIsRuleModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form
              className="p-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const token = localStorage.getItem("auth_token");

                const payload = {
                  name: formData.get("name"),
                  category:
                    formData.get("category") === "all"
                      ? null
                      : formData.get("category"),
                  interval_km: formData.get("interval_km"),
                  alert_threshold_km: formData.get("alert_threshold_km"),
                };

                const res = await fetch("/api/admin/maintenance-rules", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify(payload),
                });

                if (res.ok) {
                  setIsRuleModalOpen(false);
                  fetchData();
                } else {
                  alert("Erreur lors de la création de la règle");
                }
              }}
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Nom de la tâche (ex: Vidange moteur)
                </label>
                <input
                  required
                  name="name"
                  type="text"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  S'applique à
                </label>
                <select
                  name="category"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="all">Tous les véhicules</option>
                  <option value="SUV">Uniquement les SUV</option>
                  <option value="Citadine">Uniquement les Citadines</option>
                  <option value="Luxe">Uniquement les Luxes</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Intervalle (en km)
                  </label>
                  <input
                    required
                    name="interval_km"
                    type="number"
                    placeholder="Ex: 10000"
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Alerte (km avant)
                  </label>
                  <input
                    required
                    name="alert_threshold_km"
                    type="number"
                    placeholder="Ex: 1000"
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl mt-4 hover:bg-red-700 transition"
              >
                Enregistrer la règle
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
