import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import PromoBanner from '../components/PromoBanner'
import Footer from '../components/Footer'
import { Star, Film, Tv,Flame} from 'lucide-react'
import MovieRow from '../components/MovieRow' 




import { getPopularMovies,getMovieGenres,getTopRatedMovies, getTopRatedSeries,getTvGenres,getTrending } from "../services/api"
import { useState, useEffect } from "react"


function Home() {
  const [popularMovies , setPopularMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [topRatedSeries, setTopRatedSeries] = useState([])
  const [trending, setTrending] = useState([])




  useEffect(()=>{
    async function chrg1 (){
        try{
          const films = await getPopularMovies()
          setPopularMovies(films)

          const listeGenres = await getMovieGenres()
          

          const toprated = await getTopRatedMovies()
          setTopRatedMovies(toprated)

          const series = await getTopRatedSeries()
          setTopRatedSeries(series)
          
          const genresSeries = await getTvGenres()
        
          const tendance = await getTrending()
          setTrending(tendance)

          setGenres([...listeGenres, ...genresSeries])

        }
        
        catch(error){
          console.log("Erreur :", error)
        }
    }
    chrg1 ()

  },[])

  function getGenreNames(genreIds){
    return genreIds.map((id) => genres.find((g) => g.id === id)?.name).join(", ")
  }

  return (
    <div className="flex min-h-screen bg-[#0F0B1A]">
      <Sidebar />

      <div className="flex-1">
        <Navbar />
        <main className="pt-15 px-2 flex flex-col gap-8">
            <Hero />
              <MovieRow title={'Tendances du moment'} icon={<Flame size={24} className="text-[#7417E8]" />}  movies={trending} getGenreNames={getGenreNames}/>
              <MovieRow title={'Films populaires'} icon={<Film size={24} className="text-[#7417E8]" />}  movies={popularMovies} getGenreNames={getGenreNames}/>
              <MovieRow title={'Recommandé pour vous'} icon={<Star size={24} className="text-[#7417E8]" />}  movies={topRatedMovies} getGenreNames={getGenreNames}/>
              <MovieRow title={'Séries à ne pas manquer'} icon={<Tv size={24} className="text-[#7417E8]" />}  movies={topRatedSeries} getGenreNames={getGenreNames}/>
            <PromoBanner />
            <Footer />
        </main>
      </div>
    </div>
  )
}

export default Home

