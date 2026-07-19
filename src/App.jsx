import React,{useState} from 'react'

import Home from "./pages/Home"
import Auth from "./pages/Auth"
import Products from "./pages/Products"
import Profile from "./pages/Profile"
import bgVideo from './assets/A.mp4'

import Navbar from "./components/Navbar"

import { BrowserRouter, Routes, Route } from 'react-router-dom'

export default function App() {

  //this is just jugaar
  let [isLogedIn,setisLogedIn]= useState(true) ;

  
  return (
    <BrowserRouter>
      <Navbar isLogedIn={isLogedIn}/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<Auth isLogedIn={isLogedIn}/>} />
        <Route path='/profile' element={<Profile  isLogedIn={isLogedIn}/>} />
        <Route path='/products' element={<Products />} />
      </Routes>
    </BrowserRouter>
  )
}
