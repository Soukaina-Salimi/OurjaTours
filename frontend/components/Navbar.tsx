"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const SearchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  // Vérification de la connexion au chargement de la page
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const role = localStorage.getItem("user_role");

    if (token) {
      setIsLoggedIn(true);
      setUserRole(role);
    } else {
      setIsLoggedIn(false);
      setUserRole(null);
    }
  }, []);

  // Fonction de déconnexion sécurisée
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

  // Lien vers le bon dashboard selon le rôle
  const getDashboardLink = () => {
    return userRole === "admin" ? "/admin/dashboard" : "/client/dashboard";
  };

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-6">
      <div className="max-w-6xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 h-16 flex justify-between items-center shadow-2xl shadow-black/20">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <img
            src="/logo.png"
            alt="Ourja Tours"
            className="h-18 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
          />
        </Link>

        {/* Navigation */}
        <div className="hidden lg:flex gap-8 text-[10px] font-bold text-gray-300 uppercase tracking-[0.15em]">
          <Link href="/" className="text-white hover:text-red-600 transition">
            Accueil
          </Link>
          <Link href="/vehicules" className="hover:text-white transition">
            Nos véhicules
          </Link>
          <Link href="/services" className="hover:text-white transition">
            Nos services
          </Link>
          <Link href="/a-propos" className="hover:text-white transition">
            À propos
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition">
            <SearchIcon />
          </button>

          {/* LOGIQUE CONDITIONNELLE */}
          {isLoggedIn ? (
            <>
              {/* Bouton vers l'Espace (Client ou Admin) */}
              <Link
                href={getDashboardLink()}
                className="border border-white/30 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-all"
              >
                Mon Espace
              </Link>

              {/* Bouton Déconnexion */}
              <button
                onClick={handleLogout}
                className="border border-red-600/50 text-red-500 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-red-600 hover:text-white transition-all"
              >
                Déconnexion
              </button>
            </>
          ) : (
            /* Bouton Connexion (si non connecté) */
            <Link
              href="/connexion"
              className="border border-white/30 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-all"
            >
              Connexion
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
