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
const EditIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
);
const FuelIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 22h12M4 9h10M4 4h10v16H4zM16 8h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M4 4v16" />
  </svg>
);
const GearIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export default function VehicleAdminDetailsClient({ id }: { id: string }) {
  const router = useRouter();
  const [vehicle, setVehicle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion");
        return;
      }

      try {
        const res = await fetch(`/api/admin/vehicles/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const data = await res.json();
        if (data.success) setVehicle(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchVehicle();
  }, [id, router]);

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

  const handleStatusChange = async (newStatus: string) => {
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(`/api/vehicles/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setVehicle({ ...vehicle, status: newStatus });
      } else {
        alert("Erreur de modification du statut");
      }
    } catch (err) {
      alert("Erreur serveur");
    }
  };

  const getStatusLabel = (status: string) => {
    if (status === "available") return "Disponible";
    if (status === "rented") return "Loué";
    if (status === "maintenance") return "Maintenance";
    if (status === "archived") return "Archivé";
    return status;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  if (isLoading)
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        Chargement...
      </div>
    );
  if (!vehicle)
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        Véhicule introuvable.
      </div>
    );

  return (
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[200px]"></div>
      </div>

      {/* NAVBAR */}
      <nav className="flex-shrink-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="bg-white px-3 py-1 rounded shadow-lg">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-6 w-auto object-contain"
            />
          </Link>
          <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest bg-red-600/10 px-2 py-1 rounded">
            Admin
          </span>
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Véhicules" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <Link
                href="/admin/vehicules"
                className="inline-flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition mb-4"
              >
                <ArrowLeft /> Retour à la flotte
              </Link>
              <h1 className="text-4xl font-black">
                {vehicle.brand}{" "}
                <span className="text-gray-400 italic font-medium">
                  {vehicle.model}
                </span>
              </h1>
              <p className="text-gray-500 font-mono mt-1">
                {vehicle.registration_number} • {vehicle.year}
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href={`/admin/vehicules/modifier/${vehicle.id}`}
                className="bg-white text-black px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition flex items-center gap-2"
              >
                <EditIcon /> Modifier
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Colonne Gauche : Image & Statut */}
            <div className="xl:col-span-1 space-y-6">
              <div className="relative h-64 rounded-3xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
                <img
                  src={
                    vehicle.image_url ||
                    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
                  }
                  alt={vehicle.model}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>
                <div
                  className={`absolute top-4 right-4 px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full border backdrop-blur-md ${vehicle.status === "available" ? "bg-green-500/20 text-green-400 border-green-500/30" : vehicle.status === "rented" ? "bg-red-600/20 text-red-400 border-red-600/30" : vehicle.status === "maintenance" ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" : "bg-gray-500/20 text-gray-400 border-gray-500/30"}`}
                >
                  {getStatusLabel(vehicle.status)}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
                  Gérer le statut
                </h3>
                <select
                  value={vehicle.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 text-sm font-bold text-white p-4 rounded-xl cursor-pointer outline-none focus:border-red-600 transition"
                >
                  <option value="available">Disponible</option>
                  <option value="rented">Loué</option>
                  <option value="maintenance">En Maintenance</option>
                  <option value="archived">Archivé</option>
                </select>
                <p className="text-[10px] text-gray-500 mt-3">
                  Le changement de statut est immédiat et impacte la
                  disponibilité sur le site public.
                </p>
              </div>
            </div>

            {/* Colonne Droite : Specs & Historique */}
            <div className="xl:col-span-2 space-y-8">
              {/* Specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                  <FuelIcon />
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 mb-1">
                    Carburant
                  </p>
                  <p className="font-bold text-white">{vehicle.fuel_type}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                  <GearIcon />
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 mb-1">
                    Boîte
                  </p>
                  <p className="font-bold text-white">{vehicle.transmission}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                  <UsersIcon />
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 mb-1">
                    Places
                  </p>
                  <p className="font-bold text-white">{vehicle.seats}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                  <DollarIcon />
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 mb-1">
                    Tarif / Jour
                  </p>
                  <p className="font-bold text-red-500 text-lg">
                    {vehicle.price_per_day} MAD
                  </p>
                </div>
              </div>

              {/* Historique des réservations */}
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="w-6 h-[2px] bg-red-600"></span> Historique
                  des locations
                </h2>

                {vehicle.reservations && vehicle.reservations.length > 0 ? (
                  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                      <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                        <tr>
                          <th className="px-6 py-4 font-bold">Client</th>
                          <th className="px-6 py-4 font-bold">Dates</th>
                          <th className="px-6 py-4 font-bold">Total</th>
                          <th className="px-6 py-4 font-bold">Statut</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {vehicle.reservations
                          .sort(
                            (a: any, b: any) =>
                              new Date(b.created_at).getTime() -
                              new Date(a.created_at).getTime(),
                          )
                          .map((res: any) => (
                            <tr
                              key={res.id}
                              className="hover:bg-white/5 transition"
                            >
                              <td className="px-6 py-4">
                                <p className="font-medium text-white">
                                  {res.driver_first_name} {res.driver_last_name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {res.driver_phone}
                                </p>
                              </td>
                              <td className="px-6 py-4 text-gray-400 text-xs">
                                Du {formatDate(res.start_date)}
                                <br />
                                Au {formatDate(res.end_date)}
                              </td>
                              <td className="px-6 py-4 font-bold text-white">
                                {res.total_price} MAD
                              </td>
                              <td className="px-6 py-4">
                                <span
                                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${res.status === "confirmed" ? "bg-green-500/10 text-green-400 border-green-500/20" : res.status === "cancelled" ? "bg-gray-500/10 text-gray-400 border-gray-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}
                                >
                                  {res.status === "pending"
                                    ? "En attente"
                                    : res.status === "confirmed"
                                      ? "Confirmée"
                                      : "Annulée"}
                                </span>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-500">
                    Aucune location enregistrée pour ce véhicule.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
