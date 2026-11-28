"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// --- ICONES ---
const LockIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const CalendarIcon = () => (
  <svg
    width="16"
    height="16"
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
const MapPin = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function ReservationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const carId = searchParams.get("carId");

  const [car, setCar] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Champs du formulaire
  const [formData, setFormData] = useState({
    driver_first_name: "",
    driver_last_name: "",
    driver_email: "",
    driver_phone: "",
    driver_license: "",
    start_date: "",
    end_date: "",
  });

  // --- CHARGEMENT DE LA VOITURE ET DU CLIENT ---
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        router.push("/connexion"); // Si pas connecté, on redirige
        return;
      }

      if (!carId) {
        router.push("/vehicules"); // Si pas d'ID de voiture
        return;
      }

      try {
        // 1. Récupérer les infos de la voiture
        const resCar = await fetch(`/api/vehicles/${carId}`, {
          headers: { Accept: "application/json" },
        });
        const dataCar = await resCar.json();
        if (dataCar.success) setCar(dataCar.data);

        // 2. Récupérer les infos du client connecté
        const resUser = await fetch("/api/me", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
        const dataUser = await resUser.json();

        if (dataUser.success) {
          const user = dataUser.data;
          // On sépare le nom complet (ex: "Jean Dupont") en Prénom / Nom
          const nameParts = user.name.split(" ");
          const firstName = nameParts[0] || "";
          const lastName = nameParts.slice(1).join(" ") || "";

          // On pré-remplit le formulaire
          setFormData((prev) => ({
            ...prev,
            driver_first_name: firstName,
            driver_last_name: lastName,
            driver_email: user.email || "",
            driver_phone: user.phone || "",
          }));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [carId, router]);

  // --- CALCUL DYNAMIQUE DU PRIX ---
  const calculateTotal = () => {
    if (!car || !formData.start_date || !formData.end_date) return 0;

    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1; // Minimum 1 jour

    const subtotal = car.price_per_day * diffDays;
    const serviceFee = 150;
    const insurance = 200;

    return subtotal + serviceFee + insurance;
  };

  // --- SOUMISSION ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    if (!formData.start_date || !formData.end_date) {
      setError("Veuillez sélectionner les dates de départ et de retour.");
      setIsSubmitting(false);
      return;
    }

    const totalPrice = calculateTotal();
    const token = localStorage.getItem("auth_token");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          vehicle_id: car.id,
          ...formData,
          total_price: totalPrice,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Réservation confirmée avec succès !");
        router.push("/client/reservations"); // Redirection vers l'espace client
      } else {
        setError(data.message || "Erreur lors de la réservation.");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading)
    return (
      <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
        Chargement...
      </div>
    );
  if (!car)
    return (
      <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
        Véhicule introuvable.
      </div>
    );

  const total = calculateTotal();

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-32 pb-20">
        <div className="mb-10">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Finalisez votre réservation.
          </h1>
          <p className="text-gray-400 font-light">
            Plus qu'une étape avant de prendre la route.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-7 space-y-8">
            {/* Étape 1 : Infos */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h2 className="text-xl font-bold">
                  Informations du conducteur
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Prénom
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.driver_first_name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        driver_first_name: e.target.value,
                      })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Nom
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.driver_last_name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        driver_last_name: e.target.value,
                      })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.driver_email}
                    onChange={(e) =>
                      setFormData({ ...formData, driver_email: e.target.value })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Téléphone
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.driver_phone}
                    onChange={(e) =>
                      setFormData({ ...formData, driver_phone: e.target.value })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    N° Permis de conduire
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.driver_license}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        driver_license: e.target.value,
                      })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Étape 2 : Dates */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h2 className="text-xl font-bold">Dates de location</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Date de départ
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.start_date}
                    onChange={(e) =>
                      setFormData({ ...formData, start_date: e.target.value })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Date de retour
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.end_date}
                    onChange={(e) =>
                      setFormData({ ...formData, end_date: e.target.value })
                    }
                    className="w-full bg-[#050505]/50 border border-white/10 rounded-lg p-3 text-sm focus:border-red-600 outline-none [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Récap Sticky */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 lg:p-8">
              <h3 className="text-2xl font-bold mb-6">Récapitulatif</h3>

              <div className="relative h-40 rounded-xl overflow-hidden mb-6 border border-white/10">
                <img
                  src={car.image_url}
                  alt={car.model}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white border border-white/10">
                  {car.category}
                </div>
              </div>

              <h4 className="text-xl italic text-white mb-6">
                {car.brand} {car.model}
              </h4>

              <div className="space-y-3 text-sm border-t border-white/10 pt-6 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Prix de base</span>
                  <span>{car.price_per_day} DH / jour</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Frais de service</span>
                  <span>150 DH</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Assurance</span>
                  <span>200 DH</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-6 mb-8">
                <span className="text-lg font-bold">Total</span>
                <span className="text-3xl font-bold text-red-600">
                  {total} DH
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black py-4 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mb-4 disabled:opacity-50"
              >
                <LockIcon />{" "}
                {isSubmitting ? "Traitement..." : "Confirmer la réservation"}
              </button>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </main>
  );
}
