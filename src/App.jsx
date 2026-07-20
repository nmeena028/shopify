import React,{useState} from 'react'

import Home from "./pages/Home"
import Auth from "./pages/Auth"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductsDetails"
import Profile from "./pages/Profile"
import bgVideo from './assets/A.mp4'
import Cart from './pages/Cart'

import Navbar from "./components/Navbar"

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AnimatedBackground from './components/AnimatedBackground'

export default function App() {

  //this is just jugaar
  let [isLogedIn,setisLogedIn]= useState(true) ;

  let [cart,setCart] = useState([]);

  
  return (
    <BrowserRouter >
      <Navbar isLogedIn={isLogedIn} setisLogedIn={setisLogedIn}/>
      <AnimatedBackground />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<Auth isLogedIn={isLogedIn} setisLogedIn={setisLogedIn}/>} />
        <Route path='/profile' element={<Profile  isLogedIn={isLogedIn}/>} />
        <Route path='/products' element={<Products setCart={setCart}/>} />
        <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  )
}
