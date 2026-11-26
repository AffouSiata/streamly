
import React from 'react'
import { ArrowRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="w-full border-t border-[#202A4B] bg-[#080D1C] px-8 py-10">

      <div className="grid grid-cols-4 gap-8">

        {/* Liens rapides */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">
            Liens rapides
          </h3>

          <ul className="flex flex-col gap-3 text-sm text-[#D9DDFB]">
            <li><a href="/" className="hover:text-[#A855F7]">Accueil</a></li>
            <li><a href="/films" className="hover:text-[#A855F7]">Films</a></li>
            <li><a href="/series" className="hover:text-[#A855F7]">Séries</a></li>
            <li><a href="/ma-liste" className="hover:text-[#A855F7]">Ma liste</a></li>
          </ul>
        </div>

        {/* Par genres */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">
            Par genres
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <ul className="flex flex-col gap-3 text-sm text-[#D9DDFB]">
              <li>Action</li>
              <li>Comédie</li>
              <li>Drame</li>
              <li>Horreur</li>
              <li>Romance</li>
            </ul>
          </div>
        </div>

        {/* À propos */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">
            À propos
          </h3>

          <ul className="flex flex-col gap-3 text-sm text-[#D9DDFB]">
            <li>Qui sommes-nous</li>
            <li>Conditions d'utilisation</li>
            <li>Politique de confidentialité</li>
            <li>Nous contacter</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">
            Restez informé
          </h3>

          <p className="text-sm text-[#D9DDFB] leading-6 mb-4">
            Recevez nos nouveautés et offres exclusives par email.
          </p>

          <div className="flex items-center bg-[#151D3B] border border-[#29345C] rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="w-full min-w-0 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-[#8992B5]"
            />

            <button
              type="button"
              className="bg-[#7417E8] text-white p-3 hover:bg-[#8B35F5] transition"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
