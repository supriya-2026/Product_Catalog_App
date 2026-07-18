
import { Routes,Route } from "react-router-dom";
import Home from "./Components/Home";
import ProductDetails from "./Components/ProductDetails";
import Navbar from './Navbar'

function App(){
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<h2>welcome page</h2>}/>
      <Route path='/products' element={<Home/>}/>
      <Route path='/product/:id' element={<ProductDetails/>}/>
    </Routes>
    </>
  )
}
export default App;