
import img from '../assets/hero2.jpeg'
import React from 'react'
import '../index.css'
import { Play , Plus, ChevronLeft, ChevronRight} from 'lucide-react'


function Hero() {
  return (
    <div className="relative pt-12 w-full h-[420px] rounded-2xl overflow-hidden">
        <img src={img} alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0B1A] via-[#0F0B1A]/80 to-transparent"></div>
        <div className="absolute  top-0 left-0 p-6 flex flex-col justify-center h-full">
            <span className=" w-16 inline-block bg-[#7417E8] text-white px-4 py-2 rounded-full">Série</span>
            <h1 className="hero-title text-5xl font-bold text-white mt-4 uppercase">The last of us</h1>
            <p className=" text-xl text-[#D9DDFB] mt-3 max-w-md leading-relaxed">Dans un monde ravagé par une pandémie, un homme et une jeune fille se lancent dans un voyage périlleux pour survivre.</p>
            <div className="mt-5 flex items-center gap-4 mb-2">
                <span className="text-[#D9DDFB] text-sm">2023</span>
                <span className="text-[#7417E8]">•</span>
                <span className="text-[#D9DDFB] text-sm">16+</span>
                <span className="text-[#7417E8]">•</span>
                <span className="text-[#D9DDFB] text-sm">1 saison</span>
                <span className="text-[#7417E8]">•</span>
                <span className="text-[#D9DDFB] text-sm">Drame, Aventure</span>
            </div> 
        </div>
        <div className="absolute bottom-4 left-0 right-0 grid grid-cols-3 items-center px-6">
            <div className="flex items-center justify-start gap-4">
                <div className="flex items-center gap-2 bg-[#7417E8] text-white px-6 py-3 rounded-full hover:bg-[#260D68] hover:text-white transition-all cursor-pointer">
                    <Play size={20} className="shrink-0" />
                    <button>Regarder</button>
                </div>
                <div className="flex items-center gap-2 bg-[#151D3B] text-white px-6 py-3 rounded-full border border-[#7417E8] hover:bg-[#260D68] hover:text-white transition-all cursor-pointer">
                    <Plus size={20} className="shrink-0" />
                    <button className="text-white ">Ma Liste</button>
                </div>
            </div>
            <div className="flex items-center justify-center gap-2">
                <span className="w-3 h-3 bg-[#7417E8] rounded-full"></span>
                <span className="w-3 h-3 bg-[#D9DDFB] rounded-full"></span>
                <span className="w-3 h-3 bg-[#D9DDFB] rounded-full"></span>
                <span className="w-3 h-3 bg-[#D9DDFB] rounded-full"></span>
            </div>
            <div className="flex items-center justify-end gap-3">
                <button className="p-3 bg-[#151D3B] border border-[#7417E8] rounded-full text-white hover:bg-[#7417E8] transition-all">
                    <ChevronLeft size={20} shrink-0/>
                </button>

                <button className="p-3 bg-[#151D3B] border border-[#7417E8] rounded-full text-white hover:bg-[#7417E8] transition-all">
                    <ChevronRight size={20} shrink-0/>
                </button>
            </div>
        </div>
       
    </div>
  )
}

export default Hero