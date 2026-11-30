import { Heart } from 'lucide-react' 
import Img1 from '../assets/images1.png'
import { Link } from 'react-router-dom'

function MovieCard({ title, year, genre, image,id, type }) {
    
  return (
    <Link to={`/details/${type}/${id}`} className="flex flex-col">
        <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden bg-[#151D3B]">
            <img src={image || Img1} alt={title} className="w-full h-full object-cover" />
            <span className="absolute top-2 right-2 bg-[#7417E8] text-white text-xs font-bold px-2 py-1 rounded-full">HD</span>
            <button type="button" aria-label="Ajouter à ma liste" className="absolute top-2 left-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-[#7417E8] transition-colors">
                <Heart size={16} />
            </button>
        </div>
        <div className="pt-2">
            <h5 className="text-sm font-semibold text-white truncate">{title}</h5>
            <div className="flex items-center gap-1 mt-1 text-xs text-[#D9DDFB]">
                <span className="shrink-0">{year}</span>
                <span className="text-[#7417E8]">•</span>
                <span className="truncate min-w-0">{genre}</span>
            </div>
        </div>
    </Link>
  )
}

export default MovieCard