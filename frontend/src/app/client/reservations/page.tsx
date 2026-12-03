"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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

export default function ReservationsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("Toutes");
  const [search, setSearch] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [clientName, setClientName] = useState("Client");

  // --- CHARGEMENT DES RÉSERVATIONS ---
  useEffect(() => {
    const storedName = localStorage.getItem("user_name");
    if (storedName) setClientName(storedName);
    const fetchBookings = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion");
        return;
      }

      try {
        const res = await fetch("/api/client/reservations", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const data = await res.json();

        if (data.success) {
          setBookings(data.data);
        }
      } catch (err) {
        console.error("Erreur de chargement", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [router]);

  // --- LOGIQUE D'AFFICHAGE DU STATUT ---
  // La BD contient 'pending', 'confirmed'. On ajoute une logique de date pour savoir si c'est en cours ou terminé.
  const getBookingStatus = (booking: any) => {
    if (booking.status === "cancelled")
      return { label: "Annulé", color: "bg-gray-500/20 text-gray-400" };

    const now = new Date();
    const start = new Date(booking.start_date);
    const end = new Date(booking.end_date);

    if (now > end)
      return { label: "Terminé", color: "bg-green-500/10 text-green-400" };
    if (now >= start && now <= end)
      return { label: "En cours", color: "bg-red-600/20 text-red-500" };
    return { label: "À venir", color: "bg-blue-500/20 text-blue-400" };
  };

  // --- FILTRAGE ---
  const filteredBookings = bookings.filter((b) => {
    const statusObj = getBookingStatus(b);
    const matchFilter = filter === "Toutes" || statusObj.label === filter;

    const carName = b.vehicle ? `${b.vehicle.brand} ${b.vehicle.model}` : "";
    const matchSearch =
      carName.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toString().includes(search);

    return matchFilter && matchSearch;
  });

  // Formatage de date (ex: "24 Avril 2024")
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };
  const handleDownloadContract = async (reservationId: number) => {
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(
        `/api/client/reservations/${reservationId}/contract`,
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
        alert("Erreur lors du téléchargement du contrat.");
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Client */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 sticky top-28 flex flex-col gap-2">
            <div className="flex items-center gap-3 p-3 mb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center text-red-600 font-bold text-sm">
                {clientName.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{clientName}</p>
                <p className="text-[10px] text-gray-500">Espace Client</p>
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Mes Réservations" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {item.icon} {item.name}
              </Link>
            ))}

            <div className="border-t border-white/10 mt-4 pt-4">
              <button
                onClick={() => {
                  localStorage.clear();
                  router.push("/connexion");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-600 transition-all"
              >
                <LogOut /> Déconnexion
              </button>
            </div>
          </div>
        </aside>

        {/* Contenu Principal */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-1">Mes Réservations</h1>
              <p className="text-gray-400 text-sm font-light">
                Retrouvez l'historique de vos locations.
              </p>
            </div>

            <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-4 py-2">
              <SearchIcon />
              <input
                type="text"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm text-white ml-2 placeholder-gray-500"
              />
            </div>
          </div>

          {/* Filtres */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {["Toutes", "À venir", "En cours", "Terminé"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${filter === f ? "bg-red-600 text-white" : "bg-white/5 text-gray-400 hover:text-white"}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Liste des réservations */}
          {isLoading ? (
            <div className="text-center text-gray-500 py-20 animate-pulse">
              Chargement de vos réservations...
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-gray-400 mb-4">
                Vous n'avez aucune réservation pour le moment.
              </p>
              <Link
                href="/vehicules"
                className="bg-red-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition"
              >
                Découvrir nos véhicules
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => {
                const status = getBookingStatus(booking);
                const car = booking.vehicle; // La relation avec le véhicule

                return (
                  <div
                    key={booking.id}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center hover:bg-white/10 transition"
                  >
                    <img
                      src={
                        car?.image_url ||
                        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"
                      }
                      alt="Voiture"
                      className="w-full md:w-32 h-24 object-cover rounded-xl bg-slate-900"
                    />
                    <div className="flex-1 w-full">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-xl font-bold">
                          {car
                            ? `${car.brand} ${car.model}`
                            : "Véhicule inconnu"}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3">
                        Réservation N° RES-
                        {booking.id.toString().padStart(4, "0")}
                      </p>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4 w-full">
                        <p className="text-sm text-gray-400">
                          Du {formatDate(booking.start_date)} au{" "}
                          {formatDate(booking.end_date)}
                        </p>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <p className="font-bold text-white text-lg">
                            {booking.total_price} MAD
                          </p>

                          {/* BOUTON DE TÉLÉCHARGEMENT DU CONTRAT */}
                          {booking.status !== "cancelled" && (
                            <button
                              onClick={() => handleDownloadContract(booking.id)}
                              className="bg-white/10 border border-white/20 text-white hover:bg-white hover:text-black px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition flex items-center gap-2"
                            >
                              Contrat PDF
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
