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
const ArrowRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M5 12h14M12 5l7 7-7 7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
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
const CloseIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="18" x2="6" y1="6" y2="18" />
    <line x1="6" x2="18" y1="6" y2="18" />
  </svg>
);

export default function AdminContratsPage() {
  const router = useRouter();
  // On passe de 2 à 3 onglets
  const [activeTab, setActiveTab] = useState<"pickups" | "returns" | "history">(
    "pickups",
  );
  const [reservations, setReservations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // États pour la Modal
  const [selectedRes, setSelectedRes] = useState<any>(null);
  const [modalType, setModalType] = useState<
    "pickup" | "return" | "contract" | null
  >(null);
  const [mileage, setMileage] = useState("");
  const [fuel, setFuel] = useState("100%");
  const [fees, setFees] = useState("0");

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
      if (data.success) setReservations(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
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

  const openModal = (res: any, type: "pickup" | "return" | "contract") => {
    setSelectedRes(res);
    setModalType(type);
    if (type === "pickup") {
      setMileage("");
      setFuel("100%");
    } else if (type === "return") {
      setMileage(
        res.start_mileage ? (Number(res.start_mileage) + 100).toString() : "",
      );
      setFuel(res.start_fuel || "100%");
      setFees("0");
    }
  };

  const submitValidation = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("auth_token");
    const endpoint = modalType === "pickup" ? "pickup" : "return";
    const payload =
      modalType === "pickup"
        ? { start_mileage: mileage, start_fuel: fuel }
        : { end_mileage: mileage, end_fuel: fuel, additional_fees: fees };

    try {
      const res = await fetch(
        `/api/admin/reservations/${selectedRes.id}/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );
      if (res.ok) {
        setModalType(null);
        fetchReservations();
      } else {
        alert("Erreur lors de la validation.");
      }
    } catch (err) {
      alert("Erreur serveur.");
    }
  };

  // Filtrage des données
  const pickups = reservations.filter((r) => r.status === "confirmed");
  const returns = reservations.filter((r) => r.status === "in_progress");
  const history = reservations.filter((r) => r.status === "completed");

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const handleDownloadContract = async (reservationId: number) => {
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(
        `/api/admin/reservations/${reservationId}/contract`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Contrat-RES-${reservationId}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        alert("Erreur lors de la génération du contrat PDF.");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur de connexion.");
    }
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Contrats & Départs" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-1">
              Contrats & Départs/Retours
            </h1>
            <p className="text-gray-400 text-sm font-light">
              Gérez les check-lists et l'état des lieux des véhicules.
            </p>
          </div>

          {/* Onglets */}
          <div className="flex flex-wrap gap-2 mb-6 bg-white/5 p-1 rounded-xl w-fit border border-white/10">
            <button
              onClick={() => setActiveTab("pickups")}
              className={`px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition ${activeTab === "pickups" ? "bg-red-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
            >
              Départs à valider ({pickups.length})
            </button>
            <button
              onClick={() => setActiveTab("returns")}
              className={`px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition ${activeTab === "returns" ? "bg-green-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
            >
              Retours en cours ({returns.length})
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition ${activeTab === "history" ? "bg-white/20 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
            >
              Historique ({history.length})
            </button>
          </div>

          {isLoading ? (
            <div className="text-center py-20 text-gray-500">Chargement...</div>
          ) : (
            <>
              {/* VUE CARTES : PICKUPS & RETURNS */}
              {(activeTab === "pickups" || activeTab === "returns") && (
                <div className="space-y-4">
                  {(activeTab === "pickups" ? pickups : returns).length ===
                  0 ? (
                    <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10 text-gray-500">
                      Aucune réservation en attente pour cette catégorie.
                    </div>
                  ) : (
                    (activeTab === "pickups" ? pickups : returns).map((res) => (
                      <div
                        key={res.id}
                        className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-12 h-12 rounded-xl border flex items-center justify-center text-lg font-bold ${activeTab === "pickups" ? "bg-red-600/10 border-red-600/20 text-red-500" : "bg-green-600/10 border-green-600/20 text-green-500"}`}
                            >
                              {res.id}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold mb-1">
                                {res.driver_first_name} {res.driver_last_name}
                              </h3>
                              <p className="text-xs text-gray-500">
                                {res.vehicle?.brand} {res.vehicle?.model} •{" "}
                                {res.vehicle?.registration_number}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 text-xs">
                            <div className="bg-black/30 px-3 py-2 rounded-lg border border-white/5">
                              <span className="text-gray-500 block text-[9px] uppercase tracking-widest mb-1">
                                Départ prévu
                              </span>
                              <span className="font-mono text-white">
                                {formatDate(res.start_date)}
                              </span>
                            </div>
                            <div className="bg-black/30 px-3 py-2 rounded-lg border border-white/5">
                              <span className="text-gray-500 block text-[9px] uppercase tracking-widest mb-1">
                                Retour prévu
                              </span>
                              <span className="font-mono text-white">
                                {formatDate(res.end_date)}
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-2 w-full md:w-auto">
                            <button
                              onClick={() => handleDownloadContract(res.id)}
                              className="flex-1 md:flex-none px-4 py-3 bg-white text-black rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-gray-200 transition flex items-center justify-center gap-2"
                            >
                              <DownloadIcon /> Contrat PDF
                            </button>
                            <button
                              onClick={() =>
                                openModal(
                                  res,
                                  activeTab === "pickups" ? "pickup" : "return",
                                )
                              }
                              className={`flex-1 md:flex-none px-4 py-3 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition flex items-center justify-center gap-2 ${activeTab === "pickups" ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}`}
                            >
                              Valider <ArrowRight />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* VUE TABLEAU : HISTORIQUE */}
              {activeTab === "history" && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
                  {history.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                      Aucune location terminée pour le moment.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                          <tr>
                            <th className="px-6 py-4 font-bold">
                              Client & Véhicule
                            </th>
                            <th className="px-6 py-4 font-bold">Dates</th>
                            <th className="px-6 py-4 font-bold">Kilométrage</th>
                            <th className="px-6 py-4 font-bold">Carburant</th>
                            <th className="px-6 py-4 font-bold">Total</th>
                            <th className="px-6 py-4 font-bold text-right">
                              Contrat
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {history.map((res) => (
                            <tr
                              key={res.id}
                              className="hover:bg-white/5 transition"
                            >
                              <td className="px-6 py-4">
                                <p className="font-bold text-white">
                                  {res.driver_first_name} {res.driver_last_name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {res.vehicle?.brand} {res.vehicle?.model} (
                                  {res.vehicle?.registration_number})
                                </p>
                              </td>
                              <td className="px-6 py-4 text-gray-400 text-xs">
                                <p>
                                  Du:{" "}
                                  {formatDate(res.start_date).split(" à")[0]}
                                </p>
                                <p>
                                  Au: {formatDate(res.end_date).split(" à")[0]}
                                </p>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-xs text-gray-400">
                                  <p>
                                    Départ:{" "}
                                    <span className="font-mono text-white">
                                      {res.start_mileage || "-"} km
                                    </span>
                                  </p>
                                  <p>
                                    Retour:{" "}
                                    <span className="font-mono text-white">
                                      {res.end_mileage || "-"} km
                                    </span>
                                  </p>
                                  {res.start_mileage && res.end_mileage && (
                                    <p className="text-green-400 font-bold mt-1">
                                      Parcouru:{" "}
                                      {res.end_mileage - res.start_mileage} km
                                    </p>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-xs text-gray-400">
                                <p>
                                  Départ:{" "}
                                  <span className="text-white">
                                    {res.start_fuel || "-"}
                                  </span>
                                </p>
                                <p>
                                  Retour:{" "}
                                  <span className="text-white">
                                    {res.end_fuel || "-"}
                                  </span>
                                </p>
                              </td>
                              <td className="px-6 py-4">
                                <p className="font-bold text-white">
                                  {res.total_price} MAD
                                </p>
                                {Number(res.additional_fees) > 0 && (
                                  <p className="text-[10px] text-red-400 font-bold mt-1">
                                    +{res.additional_fees} MAD frais
                                  </p>
                                )}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button
                                  onClick={() => handleDownloadContract(res.id)}
                                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 inline-flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition"
                                  title="Télécharger le contrat"
                                >
                                  <DownloadIcon />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ================= MODALES ================= */}
      {modalType && selectedRes && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">
                {modalType === "pickup"
                  ? "Validation de Départ"
                  : modalType === "return"
                    ? "Validation de Retour"
                    : "Aperçu du Contrat"}
              </h2>
              <button
                onClick={() => setModalType(null)}
                className="text-gray-400 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>

            {modalType === "contract" ? (
              <div className="p-6 space-y-4 text-sm">
                <div className="bg-white/5 p-5 rounded-xl border border-white/10 mb-4 space-y-2">
                  <h3 className="font-bold text-lg text-white mb-3">
                    Contrat Ourja Tours
                  </h3>
                  <p className="text-gray-400">
                    Client :{" "}
                    <strong className="text-white">
                      {selectedRes.driver_first_name}{" "}
                      {selectedRes.driver_last_name}
                    </strong>
                  </p>
                  <p className="text-gray-400">
                    Permis :{" "}
                    <span className="text-white">
                      {selectedRes.driver_license}
                    </span>
                  </p>
                  <p className="text-gray-400">
                    Véhicule :{" "}
                    <span className="text-white">
                      {selectedRes.vehicle?.brand} {selectedRes.vehicle?.model}{" "}
                      ({selectedRes.vehicle?.registration_number})
                    </span>
                  </p>
                  <p className="text-gray-400">
                    Période :{" "}
                    <span className="text-white">
                      {formatDate(selectedRes.start_date)} au{" "}
                      {formatDate(selectedRes.end_date)}
                    </span>
                  </p>

                  {selectedRes.start_mileage && (
                    <div className="border-t border-white/10 mt-2 pt-2 text-xs">
                      <p className="text-gray-400">
                        Km Départ :{" "}
                        <span className="text-white">
                          {selectedRes.start_mileage}
                        </span>
                      </p>
                      <p className="text-gray-400">
                        Essence Départ :{" "}
                        <span className="text-white">
                          {selectedRes.start_fuel}
                        </span>
                      </p>
                      {selectedRes.end_mileage && (
                        <>
                          <p className="text-gray-400">
                            Km Retour :{" "}
                            <span className="text-white">
                              {selectedRes.end_mileage}
                            </span>
                          </p>
                          <p className="text-gray-400">
                            Essence Retour :{" "}
                            <span className="text-white">
                              {selectedRes.end_fuel}
                            </span>
                          </p>
                        </>
                      )}
                    </div>
                  )}

                  <div className="border-t border-white/10 my-2 pt-2 flex justify-between font-bold text-lg">
                    <span className="text-gray-400">Total</span>
                    <span className="text-red-500">
                      {selectedRes.total_price} MAD
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="w-full bg-white text-black font-bold py-3 rounded-xl mt-4 hover:bg-gray-200 transition"
                >
                  Imprimer / PDF
                </button>
              </div>
            ) : (
              <form onSubmit={submitValidation} className="p-6 space-y-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-4">
                  <p className="text-sm text-gray-300">
                    Véhicule :{" "}
                    <strong className="text-white">
                      {selectedRes.vehicle?.brand} {selectedRes.vehicle?.model}
                    </strong>
                  </p>
                  <p className="text-sm text-gray-300">
                    Client :{" "}
                    <strong className="text-white">
                      {selectedRes.driver_first_name}
                    </strong>
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Kilométrage{" "}
                    {modalType === "pickup" ? "de départ" : "de retour"}
                  </label>
                  <input
                    required
                    value={mileage}
                    onChange={(e) => setMileage(e.target.value)}
                    type="number"
                    placeholder="Ex: 45200"
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Niveau de carburant
                  </label>
                  <select
                    value={fuel}
                    onChange={(e) => setFuel(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white outline-none focus:border-red-600"
                  >
                    <option value="100%">100% (Plein)</option>
                    <option value="75%">75% (3/4)</option>
                    <option value="50%">50% (1/2)</option>
                    <option value="25%">25% (1/4)</option>
                    <option value="0%">0% (Vide)</option>
                  </select>
                </div>
                {modalType === "return" && (
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Frais supplémentaires (MAD)
                    </label>
                    <input
                      value={fees}
                      onChange={(e) => setFees(e.target.value)}
                      type="number"
                      className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white outline-none focus:border-red-600"
                      placeholder="Retard, essence..."
                    />
                  </div>
                )}
                <button
                  type="submit"
                  className={`w-full font-bold py-3 rounded-xl mt-4 transition ${modalType === "pickup" ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"} text-white`}
                >
                  {modalType === "pickup"
                    ? "Confirmer le départ"
                    : "Confirmer le retour"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
