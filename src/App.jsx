import Home from './pages/Home'
import Detail from './pages/Details'
import Movies from './pages/Movies'
import Series from './pages/Series'
import MyList from './pages/MyList'
import {Routes,Route} from "react-router-dom"


function App() {
  
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details/:type/:id" element={<Detail />} />
      <Route path="/films" element={<Movies />} />
      <Route path="/series" element={<Series />} />
      <Route path="/ma-liste" element={<MyList />} />
      <Route path="/genre/:id" element={<Movies />} />
    </Routes>
    
    
  )

}



export default App
