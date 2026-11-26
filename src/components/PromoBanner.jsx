
import React from 'react'
import { MonitorSmartphone, Apple, Play } from 'lucide-react'
import BannerImg from '../assets/banner.png'

function PromoBanner() {
  return (
    <section className="relative w-full h-60 rounded-xl overflow-hidden border border-[#7417E8]/40">
        <img src={BannerImg} alt="Regarder Streamly sur tous vos appareils" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#26004D] via-[#26004D]/90 to-transparent"></div>
        <div className="relative z-10 flex items-center h-full px-8 gap-7">

        <MonitorSmartphone size={65} className="text-[#B65CFF] shrink-0"/>

        <div className="flex flex-col gap-4">
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">Regardez partout, tout le temps</h2>
                <p className="text-sm text-[#D9DDFB] leading-6">Sur votre TV, ordinateur, tablette ou smartphone.<br />
                Votre univers de divertissement vous suit partout.
                </p>
            </div>
          <div className="flex items-center gap-4">

            <button className="flex items-center gap-2 bg-black border border-gray-700 rounded-lg px-4 py-2 text-white hover:bg-gray-900 transition">
              <Apple size={27} />
              <span className="text-left leading-tight">
                <span className="block text-[9px]">Disponible sur</span>
                <span className="font-bold text-sm">App Store</span>
              </span>
            </button>

            <button className="flex items-center gap-2 bg-black border border-gray-700 rounded-lg px-4 py-2 text-white hover:bg-gray-900 transition">
              <Play size={25} className="text-green-400" />
              <span className="text-left leading-tight">
                <span className="block text-[9px]">DISPONIBLE SUR</span>
                <span className="font-bold text-sm">Google Play</span>
              </span>
            </button>

          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
