import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-urja-black/80 backdrop-blur-xl border-t border-white/10 py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Brand */}
        <div>
          <div className="mb-8">
            <Link href="/" className="flex items-center group">
              <img
                src="/logo.png"
                alt="Ourja Tours"
                className="h-18 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </Link>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-8 font-light">
            Votre partenaire de confiance pour la location de voitures au Maroc.
            Vivez votre destination en toute liberté.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-gray-500 uppercase tracking-widest hover:text-white transition"
            >
              IG
            </a>

            <a
              href="#"
              className="text-xs text-gray-500 uppercase tracking-widest hover:text-white transition"
            >
              FB
            </a>

            <a
              href="#"
              className="text-xs text-gray-500 uppercase tracking-widest hover:text-white transition"
            >
              WA
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-white">
            Navigation
          </h4>

          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li>
              <Link href="/" className="hover:text-urja-red transition">
                Accueil
              </Link>
            </li>

            <li>
              <Link
                href="/vehicules"
                className="hover:text-urja-red transition"
              >
                Nos véhicules
              </Link>
            </li>

            <li>
              <Link href="/services" className="hover:text-urja-red transition">
                Nos services
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-urja-red transition">
                À propos
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-urja-red transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-white">
            Services
          </h4>

          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li>Location de voitures</li>
            <li>Transfert aéroport</li>
            <li>Voyages & découvertes</li>
            <li>Assistance client</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-white">
            Contact
          </h4>

          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li>contact@ourjatours.ma</li>
            <li>+212 6 00 00 00 00</li>
            <li>Agadir, Maroc</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest">
        <p>© 2026 Ourja Tours. Tous droits réservés.</p>

        <div className="flex gap-8">
          <Link href="/conditions" className="hover:text-white transition">
            Conditions générales
          </Link>

          <Link href="/confidentialite" className="hover:text-white transition">
            Confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
