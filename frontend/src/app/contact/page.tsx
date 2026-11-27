"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";

// --- ICONES ---
const MapPin = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const ClockIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const SendIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire ici
    alert("Merci ! Votre message a bien été envoyé.");
  };

  return (
    <main className="min-h-screen bg-urja-black text-white font-sans selection:bg-urja-red selection:text-white overflow-x-hidden relative">
      {/* --- IMAGE DE FOND PLEIN ÉCRAN --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop"
          alt="Route au Maroc"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-urja-black/90 via-urja-black/70 to-urja-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-urja-black via-transparent to-urja-black/80"></div>
      </div>

      <Navbar />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 pb-20">
        {/* --- HERO SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[2px] w-8 bg-urja-red"></span>
            <span className="text-urja-red text-[11px] tracking-[0.3em] uppercase font-bold">
              Contactez-nous
            </span>
            <span className="h-[2px] w-8 bg-urja-red"></span>
          </div>
          <h1 className="font-display text-5xl lg:text-7xl font-medium leading-[1.05] mb-6 drop-shadow-lg">
            Parlons de votre <br />
            <span className="italic text-gray-400 font-light">
              prochain voyage.
            </span>
          </h1>
          <p className="text-lg text-gray-300 font-light leading-relaxed drop-shadow-md">
            Une question ? Un projet de road trip ? Notre équipe est à votre
            écoute pour vous accompagner dans toutes vos démarches.
          </p>
        </div>

        {/* --- GRILLE PRINCIPALE (Infos + Formulaire) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Colonne Gauche : Informations (Prend 4 colonnes) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Adresse */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex items-start gap-5 hover:bg-white/10 transition">
              <div className="text-urja-red mt-1">
                <MapPin />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1">
                  Notre Agence
                </h3>
                <p className="text-sm text-gray-400 font-light">
                  Avenue Hassan II, Agadir 80000, Maroc
                </p>
              </div>
            </div>

            {/* Téléphone */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex items-start gap-5 hover:bg-white/10 transition">
              <div className="text-urja-red mt-1">
                <PhoneIcon />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1">
                  Téléphone
                </h3>
                <p className="text-sm text-gray-400 font-light">
                  +212 6 00 00 00 00
                </p>
                <p className="text-[10px] text-gray-500 mt-1">
                  Lun-Ven : 9h00 - 18h00
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex items-start gap-5 hover:bg-white/10 transition">
              <div className="text-urja-red mt-1">
                <MailIcon />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1">
                  Email
                </h3>
                <p className="text-sm text-gray-400 font-light">
                  contact@urjatours.ma
                </p>
                <p className="text-[10px] text-gray-500 mt-1">
                  Réponse sous 24h
                </p>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex items-start gap-5 hover:bg-white/10 transition">
              <div className="text-urja-red mt-1">
                <ClockIcon />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1">
                  Support Client
                </h3>
                <p className="text-sm text-gray-400 font-light">
                  Assistance 24/7
                </p>
              </div>
            </div>
          </div>

          {/* Colonne Droite : Formulaire (Prend 8 colonnes) */}
          <div className="lg:col-span-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10">
              <h2 className="font-display text-2xl font-medium mb-8">
                Envoyez-nous un message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      placeholder="Jean Dupont"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3.5 text-sm text-white outline-none focus:border-urja-red transition"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="jean@exemple.com"
                      className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3.5 text-sm text-white outline-none focus:border-urja-red transition"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Sujet
                  </label>
                  <input
                    type="text"
                    placeholder="Demande d'information"
                    className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3.5 text-sm text-white outline-none focus:border-urja-red transition"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Votre message..."
                    className="w-full bg-urja-black/50 border border-white/10 rounded-lg p-3.5 text-sm text-white outline-none focus:border-urja-red transition resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-urja-red text-white px-8 py-4 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center justify-center gap-3 w-full md:w-auto shadow-lg shadow-urja-red/20"
                >
                  Envoyer le message <SendIcon />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* --- SECTION : CARTE GOOGLE MAPS (Pleine largeur) --- */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 h-[400px] w-full">
          {/* Overlay subtil pour que la carte s'intègre au design sombre */}
          <div className="absolute inset-0 bg-urja-black/20 pointer-events-none z-10"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.8624658976!2d-9.643785!3d30.420120!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b704d3c0b7f3%3A0x6e594d18eb5d6c8c!2sAgadir!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter:
                "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)",
            }} // Filtre pour passer la carte en mode sombre
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Carte Urja Tours"
          ></iframe>
        </div>
      </div>

      <Footer />
    </main>
  );
}
