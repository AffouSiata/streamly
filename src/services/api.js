const API_URL = "https://api.themoviedb.org/3"
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const IMAGE_URL = "https://image.tmdb.org/t/p/w500"


// cette fonction sert a charger tous les films
export async function getPopularMovies(){
   
    const res = await fetch(`${API_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`)
        if(!res.ok){
            throw new Error("erreur lors de la recuperation des donnees")
        }
    const data = await res.json()
        return data.results  
   
}



// fonction des images permet 
export  function getImageUrl(path){
    if(path){
        return `${IMAGE_URL}${path}`
    }
    else {
        return null
    }
}


//
export async function getMovieGenres(){
    const res = await fetch(`${API_URL}/genre/movie/list?api_key=${API_KEY}&language=fr-FR`)
    if(!res.ok){
        throw new Error ("erreur lors de la reucperation")
    }
    const data = await res.json()
    return data.genres

}

//
export async function getTopRatedMovies(){
    const res = await fetch(`${API_URL}/movie/top_rated?api_key=${API_KEY}&language=fr-FR`)
        if(!res.ok){
            throw new Error("erreur lors de la recuperation des donnees")
        }
    const data = await res.json()
        return data.results  
}



// function serie 

export async function getTopRatedSeries(){
    const res = await fetch(`${API_URL}/tv/top_rated?api_key=${API_KEY}&language=fr-FR`)
    if(!res.ok){
        throw new Error("erreur lors de la recuperation ")
    }
    const data = await res.json()
    return data.results
}


//
export async function getTvGenres (){
      const res = await fetch(`${API_URL}/genre/tv/list?api_key=${API_KEY}&language=fr-FR`)
    if(!res.ok){
        throw new Error ("erreur lors de la reucperation")
    }
    const data = await res.json()
    return data.genres
}



//
export async function getTrending(){
    const res = await fetch(`${API_URL}/trending/all/day?api_key=${API_KEY}&language=fr-FR`)
    if(!res.ok){
        throw new Error ("erreur lors de la reucperation")
    }
    const data = await res.json()
    return data.results
}

export async function getDetail(type,id){
    
    const res = await fetch(`${API_URL}/${type}/${id}?api_key=${API_KEY}`)


    if(!res.ok){
        throw new Error ("erreur lors de la reucperation")
    }

    const data = (await res.json())
     console.log("Données TMDB :", data);
    return data
    
   
}
export async function getRecommendations(type, id){

    const res = await fetch(`${API_URL}/${type}/${id}/recommendations?api_key=${API_KEY}`)
    if(!res.ok){
        throw new Error ("erreur lors de la reucperation")
    }

    const data = (await res.json())
     console.log("Données TMDB :", data);
    return data 
}