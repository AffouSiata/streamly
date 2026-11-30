
import React from 'react'
import MovieCard from "./MovieCard"
import SectionTitle from "./SectionTitle"
import {getImageUrl} from "../services/api"



function MovieRow({title,icon, movies,getGenreNames}) {
  
  return (
    <>
      <SectionTitle title={title} icon={icon}  />
      <div className="grid grid-cols-5 gap-4">
        
        {movies.slice(0,5).map((movie)=>{
          return <MovieCard key={movie.id} title={movie.title || movie.name} year={movie.release_date || movie.first_air_date} genre={getGenreNames(movie.genre_ids)} image={getImageUrl(movie.backdrop_path || movie.poster_path)}
          id={movie.id} type={movie.title ? "movie" : "tv"} />
        })}
      </div>
    </>

  )
    
               
}

export default MovieRow
