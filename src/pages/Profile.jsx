import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, ShieldCheck, ShoppingBag } from "lucide-react";

export default function Profile({ isLogedIn }) {

  const navigate = useNavigate();

  useEffect(() => {

    if (!isLogedIn) {
      navigate("/auth");
    }

  }, [isLogedIn, navigate]);


  return (

    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      px-5
      pt-20
      bg-black
      text-white
    ">


      <div
        className="
        relative
        w-full
        max-w-3xl
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-[0_0_80px_rgba(0,255,255,0.12)]
        p-10
        overflow-hidden
        "
      >


        {/* Glow Effect */}

        <div className="
          absolute
          -top-20
          -right-20
          h-60
          w-60
          rounded-full
          bg-cyan-500/20
          blur-3xl
        "></div>


        <div className="
          absolute
          -bottom-20
          -left-20
          h-60
          w-60
          rounded-full
          bg-purple-500/20
          blur-3xl
        "></div>



        {/* Profile Header */}

        <div className="
          relative
          flex
          flex-col
          items-center
          text-center
        ">


          <div className="
            h-28
            w-28
            flex
            items-center
            justify-center
            rounded-full
            bg-cyan-500/20
            border
            border-cyan-400/30
            shadow-lg
          ">

            <User size={55} className="text-cyan-400"/>

          </div>



          <h1 className="
            mt-6
            text-4xl
            font-bold
          ">
            Admin Profile
          </h1>


          <p className="
            mt-2
            text-gray-400
          ">
            Welcome back! Manage your Shopify account.
          </p>


        </div>




        {/* User Information */}


        <div className="
          mt-10
          grid
          md:grid-cols-2
          gap-5
        ">


          <div className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-5
          ">

            <Mail className="text-cyan-400"/>

            <div>
              <p className="text-sm text-gray-400">
                Email
              </p>

              <p className="font-semibold">
                Admin@123
              </p>

            </div>

          </div>




          <div className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-5
          ">

            <ShieldCheck className="text-green-400"/>

            <div>

              <p className="text-sm text-gray-400">
                Account Status
              </p>

              <p className="font-semibold text-green-400">
                Active
              </p>

            </div>


          </div>





          <div className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-5
          ">

            <ShoppingBag className="text-purple-400"/>

            <div>

              <p className="text-sm text-gray-400">
                Orders
              </p>

              <p className="font-semibold">
                24 Products
              </p>

            </div>

          </div>



        </div>




        {/* Button */}

        <button
          className="
          mt-10
          w-full
          rounded-xl
          bg-cyan-500
          py-3
          font-bold
          text-black
          transition
          hover:bg-cyan-400
          hover:scale-[1.02]
          "
        >
          Explore Dashboard
        </button>



      </div>


    </div>
  )
}
