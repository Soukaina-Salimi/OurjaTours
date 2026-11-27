"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

// --- ICONES ADMIN ---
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

export default function AddVehiclePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    registration_number: "",
    year: 2024,
    fuel_type: "Essence",
    transmission: "Automatique",
    category: "SUV",
    seats: 5,
    price_per_day: 0,
    image_url:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const token = localStorage.getItem("auth_token");

    try {
      const res = await fetch("/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/admin/vehicules");
      } else {
        if (data.errors) {
          const firstError = Object.values(data.errors)[0] as string[];
          setError(firstError[0]);
        } else {
          setError("Erreur lors de l'ajout du véhicule.");
        }
      }
    } catch (err) {
      setError("Erreur de connexion au serveur.");
    } finally {
      setIsLoading(false);
    }
  };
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

        {/* --- CONTENU PRINCIPAL (Scrollable) --- */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          {/* ... Le reste de votre contenu (Header, Barre de recherche, Grille) ... */}

          {/* --- CONTENU PRINCIPAL (Formulaire) --- */}
          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-2xl">
              {/* Retour */}
              <Link
                href="/admin/vehicules"
                className="inline-flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition mb-6"
              >
                <ArrowLeft /> Retour à la flotte
              </Link>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-2xl">
                <div className="mb-8">
                  <h1 className="font-display text-3xl font-medium mb-1">
                    Ajouter un véhicule
                  </h1>
                  <p className="text-gray-400 text-sm font-light">
                    Remplissez les informations pour ajouter une voiture à votre
                    flotte.
                  </p>
                </div>

                {/* MESSAGE D'ERREUR */}
                {error && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">
                    {error}
                  </div>
                )}

                {/* Indicateur d'étapes */}
                <div className="flex items-center gap-4 mb-8">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2 flex-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= s ? "bg-urja-red text-white" : "bg-white/10 text-gray-500"}`}
                      >
                        {s}
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest ${step >= s ? "text-white" : "text-gray-500"}`}
                      >
                        {s === 1 ? "Infos" : s === 2 ? "Docs" : "Tarifs"}
                      </span>
                      {s < 3 && (
                        <div
                          className={`h-[1px] flex-1 ${step > s ? "bg-urja-red" : "bg-white/10"}`}
                        ></div>
                      )}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* ÉTAPE 1 : Infos Générales */}
                  {step === 1 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Marque
                          </label>
                          <input
                            required
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            type="text"
                            placeholder="Dacia"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Modèle
                          </label>
                          <input
                            required
                            name="model"
                            value={formData.model}
                            onChange={handleChange}
                            type="text"
                            placeholder="Duster"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Immatriculation
                          </label>
                          <input
                            required
                            name="registration_number"
                            value={formData.registration_number}
                            onChange={handleChange}
                            type="text"
                            placeholder="123-A-45"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Année
                          </label>
                          <input
                            required
                            name="year"
                            value={formData.year}
                            onChange={handleChange}
                            type="number"
                            placeholder="2024"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Carburant
                          </label>
                          <select
                            name="fuel_type"
                            value={formData.fuel_type}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          >
                            <option value="Essence">Essence</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Hybride">Hybride</option>
                            <option value="Électrique">Électrique</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Boîte
                          </label>
                          <select
                            name="transmission"
                            value={formData.transmission}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          >
                            <option value="Automatique">Automatique</option>
                            <option value="Manuelle">Manuelle</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Catégorie
                          </label>
                          <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          >
                            <option value="SUV">SUV</option>
                            <option value="Citadine">Citadine</option>
                            <option value="Luxe">Luxe</option>
                            <option value="Compacte">Compacte</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          URL de l'image (Optionnel)
                        </label>
                        <input
                          name="image_url"
                          value={formData.image_url}
                          onChange={handleChange}
                          type="url"
                          placeholder="https://..."
                          className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                        />
                      </div>
                    </div>
                  )}

                  {/* ÉTAPE 2 : Documents (Visuel) */}
                  {step === 2 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      <p className="text-xs text-gray-400 mb-4">
                        Veuillez télécharger les documents obligatoires du
                        véhicule. (Fonctionnalité d'upload bientôt disponible)
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {["Carte Grise", "Assurance", "Visite Technique"].map(
                          (doc) => (
                            <div
                              key={doc}
                              className="border border-dashed border-white/20 rounded-xl p-6 text-center cursor-not-allowed opacity-50 hover:border-urja-red hover:bg-white/5 transition group"
                            >
                              <div className="text-urja-red flex justify-center mb-3">
                                <UploadIcon />
                              </div>
                              <p className="text-xs font-bold text-white mb-1">
                                {doc}
                              </p>
                              <p className="text-[9px] text-gray-500">
                                JPG, PNG ou PDF
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                  {/* ÉTAPE 3 : Tarifs */}
                  {step === 3 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Tarif Journalier (MAD)
                          </label>
                          <input
                            required
                            name="price_per_day"
                            value={formData.price_per_day}
                            onChange={handleChange}
                            type="number"
                            placeholder="350"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Nombre de places
                          </label>
                          <input
                            required
                            name="seats"
                            value={formData.seats}
                            onChange={handleChange}
                            type="number"
                            placeholder="5"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          Caution (MAD)
                        </label>
                        <input
                          type="number"
                          placeholder="5000"
                          className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-urja-red transition"
                          disabled
                        />
                        <p className="text-[9px] text-gray-500">
                          Sera ajouté dans une prochaine mise à jour.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Boutons de navigation */}
                  <div className="flex justify-between items-center pt-6 border-t border-white/10 mt-8">
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      disabled={step === 1}
                      className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition ${step === 1 ? "opacity-0 pointer-events-none" : "text-gray-400 hover:text-white bg-white/5"}`}
                    >
                      Précédent
                    </button>

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="bg-white text-black px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-urja-red hover:text-white transition-all"
                      >
                        Suivant
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-urja-red text-white px-6 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-urja-red/20 disabled:opacity-50"
                      >
                        {isLoading
                          ? "Enregistrement..."
                          : "Ajouter le véhicule"}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
