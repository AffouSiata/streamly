import React from 'react'
import logo from '../assets/logo_str.png'
import { House, Clapperboard, Tv, Heart ,Swords,Laugh,Drama,Ghost,Rocket,WandSparkles} from 'lucide-react'
import { NavLink } from 'react-router-dom'


    const base = "group flex items-center gap-3 px-8 py-2.5 rounded border-l-4 transition-all"
    const actif = `${base} bg-[#260D68] border-l-[#7417E8] text-white font-bold`
    const normal = `${base} border-l-transparent text-[#D9DDFB] hover:bg-[#260D68] hover:border-l-[#7417E8] hover:text-white`


    const liensPrincipaux = [
        { label: "Accueil", to: "/", icone: <House size={20} className="shrink-0" /> },
        { label: "Films", to: "/films", icone: <Clapperboard size={20} className="shrink-0" /> },
        { label: "Séries", to: "/series", icone: <Tv size={20} className="shrink-0" /> },
        { label: "Ma liste", to: "/ma-liste", icone: <Heart size={20} className="shrink-0" /> },
    ]


    const genres = [
        { label: "Action", id: 28, icone: <Swords size={20} className="shrink-0" /> },
        { label: "Comédie", id: 35, icone: <Laugh size={20} className="shrink-0" /> },
        { label: "Drame", id: 18, icone: <Drama size={20} className="shrink-0" /> },
        { label: "Horreur", id: 27, icone: <Ghost size={20} className="shrink-0" /> },
        { label: "Romance", id: 10749, icone: <Heart size={20} className="shrink-0" /> },
        { label: "Science-Fiction", id: 878, icone: <Rocket size={20} className="shrink-0" /> },
        { label: "Fantastique", id: 14, icone: <WandSparkles size={20} className="shrink-0" /> },
  
    ]


function Sidebar() {
    
  return (
    
    <aside className="w-64 min-h-screen bg-[#0F0B1A] p-4 border-r border-[#202A4B] ">
        <div className="flex items-center mb-4">
            <img src={logo} alt="Logo" className="w-20 h-20 object-contain" />
            <h1 className="text-3xl font-medium text-white -translate-y-2">Streamly</h1>
        </div>
        <nav className="space-y-2">
            {liensPrincipaux.map((lien) => (
                <NavLink key={lien.to} to={lien.to} end={lien.to === "/"} className={({ isActive }) => (isActive ? actif : normal)}>
                    {lien.icone}
                    {lien.label}
                </NavLink>
            ))}
        </nav>
        <div className="mt-5 border-t border-[#202A4B]"></div>
        <h2 className="font-bold text-white mt-8">Par Genres</h2>
        <nav className="space-y-2 mt-4">
            {genres.map((genre)=>(
               <NavLink key={genre.id} to={`/genre/${genre.id}`} className={({ isActive }) => (isActive ? actif : normal)}>
                {genre.icone}
                {genre.label}
               </NavLink> 
            ))}
        </nav>
    </aside>
    
    
  )
}

export default Sidebar