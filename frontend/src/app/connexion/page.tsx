"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; // <-- Import pour la redirection

// --- ICONES ---
const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );

export default function LoginPage() {
  const router = useRouter();

  // --- ÉTATS DU FORMULAIRE ---
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // --- SOUMISSION DU FORMULAIRE ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Appel à l'API Laravel (Nginx fait le lien automatiquement)
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Si Laravel renvoie une erreur (ex: mauvais mot de passe)
        setError(data.message || "Identifiants incorrects.");
        setIsLoading(false);
        return;
      }

      // Succès : On sauvegarde le token et l'utilisateur
      // (Note: Pour la production, on utilisera des Cookies HttpOnly, mais pour le dev, localStorage est plus simple)
      localStorage.setItem("auth_token", data.data.token);
      localStorage.setItem("user_role", data.data.user.role);
      localStorage.setItem("user_name", data.data.user.name);

      // Redirection selon le rôle
      if (data.data.user.role === "admin") {
        router.push("/admin/dashboard"); // Vers le back-office
      } else {
        router.push("/client/dashboard"); // Vers l'espace client
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la connexion au serveur.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans relative overflow-hidden flex">
      {/* --- FOND GRAPHIQUE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[1000px] h-[1000px] bg-red-600/10 rounded-full blur-[200px]"></div>
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>

      {/* --- COLONNE GAUCHE : FORMULAIRE --- */}
      <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-between p-8 lg:p-20">
        <div className="flex justify-center mb-10">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-30 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto">
          <h1 className="font-bold text-5xl lg:text-6xl leading-[1.1] mb-4">
            Bon retour <br />
            <span className="italic text-gray-500 font-light">parmi nous.</span>
          </h1>
          <p className="text-gray-400 font-light text-sm mb-12 max-w-sm">
            Accédez à votre espace personnel pour gérer vos réservations et
            découvrir nos offres exclusives.
          </p>

          {/* MESSAGE D'ERREUR */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          {/* FORMULAIRE */}
          <form className="space-y-8" onSubmit={handleLogin}>
            {/* Email */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-red-500 transition">
                Adresse Email
              </label>
              <input
                type="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-red-500 transition-colors placeholder-gray-600"
                required
              />
            </div>

            {/* Mot de passe */}
            <div className="relative group">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block group-focus-within:text-red-500 transition">
                  Mot de passe
                </label>
                <Link
                  href="#"
                  className="text-[10px] text-red-500 hover:text-white transition font-bold uppercase tracking-widest"
                >
                  Oublié ?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-red-500 transition-colors placeholder-gray-600 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 bottom-3 text-gray-500 hover:text-white transition"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black py-4 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Connexion en cours..." : "Se connecter"}
            </button>
          </form>

          <div className="mt-12 text-[11px] text-gray-500 font-medium text-center">
            Pas encore de compte ?{" "}
            <Link
              href="/register"
              className="text-white hover:text-red-500 transition underline underline-offset-4 decoration-red-500"
            >
              Créer un compte
            </Link>
          </div>
        </div>

        <div className="text-[10px] text-gray-600 uppercase tracking-widest mt-12 text-center">
          © 2026 Ourja Tours. Tous droits réservés.
        </div>
      </div>

      {/* --- COLONNE DROITE : IMAGE --- */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop"
          alt="Route au Maroc"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>

        <div className="absolute bottom-12 right-12 z-10 text-right">
          <p className="text-3xl italic text-white drop-shadow-lg mb-2">
            "La route vous appartient."
          </p>
          <p className="text-[10px] text-gray-300 uppercase tracking-widest">
            Ourja Tours — Location Premium
          </p>
        </div>
      </div>
    </main>
  );
}
