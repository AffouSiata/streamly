import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {Play, Heart, Star } from 'lucide-react'
import Img1 from '../assets/images1.png'
import MovieCard from "../components/MovieCard"


import { getDetail,getImageUrl,getRecommendations} from "../services/api"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";


function Point() {
  return <span className="text-[#7417E8]">•</span>
}

function Detail() {

    const [detailDonne , setDetailDonne] = useState({})
    const [recommande,setRecommande] = useState([]) 

    
    const [loading, setLoading] = useState(true)
    const [error , setError] = useState(null)

    const { type, id } = useParams();

    


    useEffect(()=>{
        async function pagedetail(){

            try{
              
                    const detail = await getDetail(type,id)
                    setDetailDonne(detail)

            }

            catch(error){
               setError('Une erreur est survenue lors du chargement.')
                console.log("Erreur :", error)
            }
            finally {
             setLoading(false)
        }

        }
        pagedetail()
    },[type, id])


    useEffect(()=>{
        
            async function pagesimilaire(){
                try{
                     const similaire =  await getRecommendations(type,id)
                        setRecommande(similaire.results || [])

                        console.log("Réponse recommandations :", similaire)
                        console.log("Résultats :", similaire.results)
                }
                 catch(error){
                setError('Une erreur est survenue lors du chargement.')
                    console.log("Erreur :", error)
                }
            }
            pagesimilaire()
           

    },[type,id])
         


        let duree;

            if (type === "movie") {
                duree = detailDonne.runtime;
            } else {
                duree = detailDonne.episode_run_time?.[0];
            }


            if (loading) {
                return <p>Chargement...</p>
            }

            if (error) {
                return <p>{error}</p>
            }


    return (
        <div className="flex min-h-screen bg-[#0F0B1A]">
            <Sidebar />
            <div className="flex-1 min-w-0">
                <Navbar />

                <main className="pt-15 px-2 flex flex-col gap-10">
                    <section className="relative h-[460px] rounded-2xl overflow-hidden bg-[#151D3B]">
                        <img src={getImageUrl(detailDonne.backdrop_path)} alt="" className="absolute inset-0 w-full h-full object-cover"/>
                        <div className="absolute inset-0" style={{background: 'linear-gradient(to top, #0F0B1A 5%, rgba(15, 11, 26, 0.75) 45%, rgba(15, 11, 26, 0.1) 100%)',}}/>
                        
                            <div className="absolute left-6 right-6 bottom-6 flex items-end gap-6">
                                <img src={getImageUrl(detailDonne.poster_path || Img1)} alt={detailDonne.title} className="hidden md:block w-40 aspect-[2/3] object-cover rounded-lg border border-[#7417E8]/40 shrink-0"/>
                    

                            <div className="min-w-0">
                                <span className="inline-block bg-[#7417E8] text-white text-xs font-semibold px-3 py-1 rounded-full"> {type === "movie" ? "Film" : "Série"}</span>
                                <h1 className="mt-3 text-3xl md:text-4xl font-bold text-white">{detailDonne.title || detailDonne.name}</h1>
                                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#D9DDFB]">
                                    <span>{detailDonne.release_date || detailDonne.first_air_date}</span>
                                    {duree && (
                                        <>
                                            <Point />
                                            <span>{duree} min</span>
                                            <Point />
                                        </>
                                    )}
                                    <Point />
                                    {detailDonne.genres?.map((genre) => (
                                        <span key={genre.id}>{genre.name}</span>
                                    ))}
                                    <Point />
                                    <span className="flex items-center gap-1 text-[#FAC775]"><Star size={14} fill="currentColor" />{detailDonne.vote_average?.toFixed(1)}</span>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    <button type="button" className="flex items-center gap-2 bg-[#7417E8] hover:bg-[#5f12c0] text-white font-medium px-5 py-2.5 rounded-full transition-colors"><Play size={18} />Bande-annonce</button>
                                    <button type="button" className="flex items-center gap-2 border border-[#7417E8] hover:bg-[#7417E8]/20 text-white font-medium px-5 py-2.5 rounded-full transition-colors"><Heart size={18} />Ma liste</button>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="px-2">
                        <h2 className="text-xl font-bold text-white mb-3">Résumé</h2>
                        <p className="text-[#D9DDFB] leading-relaxed max-w-3xl">{detailDonne.overview}</p>
                    </section>
                    <section className="px-2">
                         <h2 className="text-xl font-bold text-white mb-4">Titres similaires</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                            {recommande.slice(0, 6).map((titre) => (
                                <MovieCard key={titre.id} title={titre.title || titre.name} year={titre.release_date || titre.first_air_date} genre={titre.genre} image={getImageUrl(titre.poster_path)} id={titre.id} type={type}/>
                            ))}
                        </div>
                    </section>

                    <Footer />
                </main>
            </div>
    </div>
    )

}

export default Detail