import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar({ isLogedIn, setisLogedIn }) {

  const navigate = useNavigate();

  function handleLogout() {
    setisLogedIn(false);
    navigate("/auth");
  }

  return (

    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-4 bg-black/20 backdrop-blur-md text-white">

      <h1 className='text-3xl font-bold cursor-pointer'>
        Shopify
      </h1>


      <ul className='flex items-center font-bold gap-8'>

        <li className='hover:text-blue-400 transition duration-300'>
          <Link to={"/"}>
            Home
          </Link>
        </li>


        <li className='hover:text-blue-400 transition duration-300'>
          <Link to={"/products"}>
            Products
          </Link>
        </li>


        {
          isLogedIn ?
            <>
              <li className='hover:text-blue-400 transition duration-300'>
                <Link to={"/profile"}>
                  Profile
                </Link>
              </li>
              <li className='hover:text-blue-400 transition duration-300'>
                <Link to={"/cart"}>Go to cart</Link>
              </li>

              <li>
                <button onClick={handleLogout}
                  className="rounded-xl bg-red-500 px-5 py-2 text-white transition hover:bg-red-600  hover:scale-105 " >
                  Logout
                </button>
              </li>
            </>
            :
            <li className='hover:text-blue-400 transition duration-300'>
              <Link to={"/auth"}>
                Auth
              </Link>
            </li>
        }


      </ul>

    </nav>
  )
}