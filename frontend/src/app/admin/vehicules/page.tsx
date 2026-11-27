"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// --- ICONES (On garde tes icônes) ---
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
const EditIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
);
const ArchiveIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="21 8 21 21 3 21 3 8" />
    <rect width="22" height="5" x="1" y="3" />
    <line x1="10" x2="14" y1="12" y2="12" />
  </svg>
);

export default function AdminVehiculesPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("Tous");
  const [search, setSearch] = useState("");
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // --- FONCTION DE DÉCONNEXION SÉCURISÉE ---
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
  // --- FONCTION D'ARCHIVAGE ---
  const handleArchive = async (id: number) => {
    if (
      !window.confirm(
        "Voulez-vous vraiment archiver ce véhicule ? Il ne sera plus visible sur le site public.",
      )
    ) {
      return;
    }

    const token = localStorage.getItem("auth_token");

    try {
      const res = await fetch(`/api/vehicles/${id}/archive`, {
        method: "PATCH", // On utilise PATCH pour une mise à jour partielle
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (res.ok) {
        // On met à jour l'état local pour refléter le changement instantanément sans recharger
        setVehicles(
          vehicles.map((v) => (v.id === id ? { ...v, status: "archived" } : v)),
        );
      } else {
        alert("Erreur lors de l'archivage.");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur de connexion au serveur.");
    }
  };
  const handleStatusChange = async (id: number, newStatus: string) => {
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
        // Mise à jour instantanée de l'interface
        setVehicles(
          vehicles.map((v) => (v.id === id ? { ...v, status: newStatus } : v)),
        );
      } else {
        alert("Erreur lors du changement de statut.");
      }
    } catch (err) {
      alert("Erreur de connexion.");
    }
  };
  // --- CHARGEMENT DES DONNÉES DEPUIS LARAVEL ---
  useEffect(() => {
    const fetchVehicles = async () => {
      const token = localStorage.getItem("auth_token");

      // Sécurité : si pas de token, retour à la page de connexion
      if (!token) {
        router.push("/connexion");
        return;
      }

      try {
        const res = await fetch("/api/vehicles", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const data = await res.json();

        if (data.success) {
          setVehicles(data.data);
        }
      } catch (err) {
        console.error("Erreur de chargement", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicles();
  }, [router]);

  // --- FILTRAGE ET RECHERCHE ---
  const filteredVehicles = vehicles.filter((v) => {
    // 1. Filtre par statut (si ce n'est pas "Tous")
    const matchFilter = filter === "Tous" || v.status === filter;

    // 2. Filtre par texte (immatriculation, marque ou modèle)
    const searchLower = search.toLowerCase();
    const matchSearch =
      v.registration_number.toLowerCase().includes(searchLower) ||
      v.brand.toLowerCase().includes(searchLower) ||
      v.model.toLowerCase().includes(searchLower);

    return matchFilter && matchSearch;
  });

  // Fonction pour traduire le statut de la BD en français
  const getStatusLabel = (status: string) => {
    if (status === "available") return "Disponible";
    if (status === "rented") return "Loué";
    if (status === "maintenance") return "Maintenance";
    if (status === "archived") return "Archivé";
    return "En préparation";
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
                  item.name === "Véhicules"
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
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">Gestion de la Flotte</h1>
              <p className="text-gray-400 text-sm font-light">
                Ajoutez, modifiez ou archivez vos véhicules.
              </p>
            </div>
            <Link
              href="/admin/vehicules/ajouter"
              className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-600/20"
            >
              <PlusIcon /> Ajouter un véhicule
            </Link>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex-1 max-w-md focus-within:border-red-600 transition">
              <SearchIcon />
              <input
                type="text"
                placeholder="Rechercher par immatriculation, marque..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm text-white ml-3 w-full placeholder-gray-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {["Tous", "available", "rented", "maintenance", "archived"].map(
                (f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${
                      filter === f
                        ? "bg-red-600 text-white"
                        : "bg-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    {f === "Tous" ? "Tous" : getStatusLabel(f)}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Grille de véhicules */}
          {isLoading ? (
            <div className="text-center text-gray-500 py-20">
              Chargement de votre flotte...
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              Aucun véhicule trouvé.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredVehicles.map((car) => (
                <div
                  key={car.id}
                  className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-[200px] overflow-hidden bg-slate-900">
                    <img
                      src={
                        car.image_url ||
                        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={car.model}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>

                    {/* Badge Statut */}
                    <div
                      className={`absolute top-4 right-4 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-full border backdrop-blur-md ${
                        car.status === "available"
                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                          : car.status === "rented"
                            ? "bg-red-600/20 text-red-400 border-red-600/30"
                            : car.status === "maintenance"
                              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                              : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                      }`}
                    >
                      {getStatusLabel(car.status)}
                    </div>
                  </div>

                  {/* Infos */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <Link
                        href={`/admin/vehicules/${car.id}`}
                        className="hover:opacity-80 transition-opacity"
                        title="Voir les détails du véhicule"
                      >
                        <h3 className="text-xl font-bold group-hover:text-red-600 transition-colors cursor-pointer hover:underline">
                          {car.brand} {car.model}
                        </h3>
                      </Link>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 px-2 py-1 rounded text-gray-300">
                        {car.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-mono mb-4">
                      {car.registration_number}
                    </p>

                    {/* Caractéristiques */}
                    <div className="flex gap-2 mb-4 text-[9px] font-bold uppercase tracking-widest">
                      <div className="bg-white/5 px-2 py-1 rounded text-gray-400">
                        {car.fuel_type}
                      </div>
                      <div className="bg-white/5 px-2 py-1 rounded text-gray-400">
                        {car.transmission}
                      </div>
                      <div className="bg-white/5 px-2 py-1 rounded text-gray-400">
                        {car.seats} Places
                      </div>
                    </div>

                    <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-auto">
                      <div>
                        <span className="text-white font-bold text-lg">
                          {car.price_per_day} MAD
                        </span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest ml-1">
                          / jour
                        </span>
                      </div>
                      {/* Remplace la div des boutons par celle-ci */}
                      <div className="flex items-center gap-2">
                        {/* MENU DÉROULANT POUR LE STATUT */}
                        <select
                          value={car.status}
                          onChange={(e) =>
                            handleStatusChange(car.id, e.target.value)
                          }
                          className="bg-[#050505] border border-white/10 text-xs font-bold uppercase tracking-widest text-gray-300 p-2 rounded-lg cursor-pointer outline-none hover:border-white/30 transition"
                        >
                          <option value="available">Disponible</option>
                          <option value="rented">Loué</option>
                          <option value="maintenance">Maintenance</option>
                          <option value="archived">Archivé</option>
                        </select>

                        {/* Bouton Modifier */}
                        <Link
                          href={`/admin/vehicules/modifier/${car.id}`}
                          className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition"
                          title="Modifier"
                        >
                          <EditIcon />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
