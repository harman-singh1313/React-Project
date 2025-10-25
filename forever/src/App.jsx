import React from "react"
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Collection from "./pages/Collection"
import About from "./pages/About"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Product from "./pages/Product"



function App() {

  return (
    <>
      <Navbar/>
          <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/collection" element={<Collection/>}/>
              <Route path="/About" element={<About/>}/>
              <Route path="/produce/:productId" element={<Product/>}/>              
              

          </Routes>  
      <Footer/>    
    </>
     
  )
}

export default App
