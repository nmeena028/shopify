import React,{Link} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {

    let navigate=useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* <video autoPlay muted loop className="w-full h-screen object-cover absolute top-0 left-0 -z-0">
        <source src={bgVideo} type='video/mp4'></source>
      </video> */}
      <div className="relative z-10 h-screen flex flex-col justify-center items-center text-center text-white px-5">

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
          Discover Your
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Perfect Style
          </span>
        </h1>

        <h2 className="mt-5 text-2xl md:text-4xl font-semibold">
          Fashion that speaks your personality
        </h2>

        <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200">
          Explore premium collections crafted for modern lifestyles.
          Find the perfect products that match your taste, comfort and confidence.
        </p>

        <div className="mt-8 flex gap-5">
          <button onClick={()=>navigate("/products")}  className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition">
            Shop Now
          </button>

          <button className="px-8 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition">
            Explore More
          </button>
        </div>

      </div>
    </div>
  )
}
