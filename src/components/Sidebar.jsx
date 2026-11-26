import React from 'react'
import logo from '../assets/logo_str.png'
import { House, Clapperboard, Tv, Heart ,Swords,Laugh,Drama,Ghost,Rocket,WandSparkles} from 'lucide-react'
function Sidebar() {
  return (
    
    <aside className="w-64 min-h-screen bg-[#0F0B1A] p-4 border-r border-[#202A4B] ">
        <div className="flex items-center mb-4">
            <img src={logo} alt="Logo" className="w-20 h-20 object-contain" />
            <h1 className="text-3xl font-medium text-white -translate-y-2">Streamly</h1>
        </div>
        <nav className="space-y-2">
           
            <a href="#" className="group flex items-center gap-3  px-8 py-2.5  rounded bg-[#260D68] border-l-4 border-l-[#7417E8] text-white font-bold transition-all"> <House size={20} className="shrink-0 text-white stroke-[2.5]" />Accueil</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"> <Clapperboard size={20} className="shrink-0 text-[#D9DDFB] group-hover:text-white group-hover:stroke-[2.5]" />Films</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"> <Tv size={20} className="shrink-0 text-[#D9DDFB] group-hover:text-white group-hover:stroke-[2.5]" />Séries</a> 
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"> <Heart size={20} className="shrink-0 text-[#D9DDFB] group-hover:text-white group-hover:stroke-[2.5]" />Ma Liste</a>
        </nav>
        <div className="mt-5 border-t border-[#202A4B]"></div>
        <h2 className="font-bold text-white mt-8">Par Genres</h2>
        <nav className="space-y-2 mt-4">
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Swords size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Action</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Laugh size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Comédie</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Drama size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Drame</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Ghost size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Horreur</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Heart size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Romance</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><Rocket size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>ScienceFiction</a>
            <a href="#" className=" group flex items-center gap-3  px-8 py-2.5 text-[#D9DDFB] rounded hover:bg-[#260D68] hover:border-l-4 hover:border-l-[#7417E8] hover:text-white hover:font-bold transition-all"><WandSparkles size={20}
  className="shrink-0 group-hover:text-white group-hover:stroke-[2.5]"/>Fantastique</a>
        </nav>
    </aside>
    
    
  )
}

export default Sidebar