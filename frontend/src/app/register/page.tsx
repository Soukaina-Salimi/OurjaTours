"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  // --- ÉTATS DU FORMULAIRE ---
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [terms, setTerms] = useState(false);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // --- SOUMISSION DU FORMULAIRE ---
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          password,
          password_confirmation: passwordConfirmation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Si Laravel renvoie des erreurs de validation (ex: email déjà pris)
        if (data.errors) {
          const firstError = Object.values(data.errors)[0] as string[];
          setError(firstError[0]);
        } else {
          setError(data.message || "Une erreur est survenue.");
        }
        setIsLoading(false);
        return;
      }

      // Succès : On sauvegarde le token et on redirige vers l'espace client
      localStorage.setItem("auth_token", data.data.token);
      localStorage.setItem("user_role", data.data.user.role);
      localStorage.setItem("user_name", data.data.user.name);

      router.push("/client/dashboard");
    } catch (err) {
      setError("Erreur de connexion au serveur.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans relative overflow-hidden flex flex-row-reverse">
      {/* --- FOND GRAPHIQUE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-[1000px] h-[1000px] bg-[#E60023]/10 rounded-full blur-[200px]"></div>
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      </div>

      {/* --- COLONNE DROITE : FORMULAIRE --- */}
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
            Rejoignez <br />
            <span className="italic text-gray-500 font-light">
              l'excellence.
            </span>
          </h1>
          <p className="text-gray-400 font-light text-sm mb-10 max-w-sm">
            Créez votre compte pour une expérience de location sur mesure et des
            privilèges exclusifs.
          </p>

          {/* MESSAGE D'ERREUR */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleRegister}>
            {/* Nom */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-[#E60023] transition">
                Nom complet
              </label>
              <input
                type="text"
                placeholder="Jean Dupont"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-[#E60023] transition-colors placeholder-gray-600"
                required
              />
            </div>

            {/* Email */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-[#E60023] transition">
                Adresse Email
              </label>
              <input
                type="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-[#E60023] transition-colors placeholder-gray-600"
                required
              />
            </div>

            {/* Téléphone */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-[#E60023] transition">
                Téléphone
              </label>
              <input
                type="tel"
                placeholder="+212 6 00 00 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-[#E60023] transition-colors placeholder-gray-600"
                required
              />
            </div>

            {/* Mot de passe */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-[#E60023] transition">
                Mot de passe
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-[#E60023] transition-colors placeholder-gray-600"
                required
                minLength={8}
              />
            </div>

            {/* Confirmer Mot de passe */}
            <div className="relative group">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 group-focus-within:text-[#E60023] transition">
                Confirmer le mot de passe
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white outline-none focus:border-[#E60023] transition-colors placeholder-gray-600"
                required
              />
            </div>

            {/* Checkbox CGU */}
            <div className="flex items-start gap-3 pt-4">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#E60023] bg-transparent border-white/20 rounded"
                required
              />
              <label className="text-[11px] text-gray-500 font-light leading-relaxed">
                J'accepte les{" "}
                <Link
                  href="#"
                  className="text-white hover:text-[#E60023] underline decoration-white/30"
                >
                  conditions générales
                </Link>{" "}
                et la{" "}
                <Link
                  href="#"
                  className="text-white hover:text-[#E60023] underline decoration-white/30"
                >
                  politique de confidentialité
                </Link>
                .
              </label>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#E60023] text-white py-4 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_30px_-10px_rgba(227,6,19,0.6)] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Création en cours..." : "S'inscrire"}
            </button>
          </form>

          <div className="mt-8 text-[11px] text-gray-500 font-medium text-center">
            Déjà membre ?{" "}
            <Link
              href="/login"
              className="text-white hover:text-[#E60023] transition underline underline-offset-4 decoration-[#E60023]"
            >
              Se connecter
            </Link>
          </div>
        </div>

        <div className="text-[10px] text-gray-600 uppercase tracking-widest mt-12 text-center">
          © 2026 Ourja Tours. Tous droits réservés.
        </div>
      </div>

      {/* --- COLONNE GAUCHE : IMAGE --- */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop"
          alt="Détail carrosserie"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#050505] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>

        <div className="absolute bottom-12 left-12 z-10">
          <p className="text-3xl italic text-white drop-shadow-lg mb-2 font-bold">
            "Rejoignez le cercle."
          </p>
          <p className="text-[10px] text-gray-300 uppercase tracking-widest">
            Ourja Tours — Location Premium
          </p>
        </div>
      </div>
    </main>
  );
}
