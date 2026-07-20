import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function Products({ setCart }) {

  const navigate = useNavigate();

  const [product, setProduct] = useState([]);


  useEffect(() => {

    axios
      .get("https://api.escuelajs.co/api/v1/products")
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  function addToCart(product) {
    setCart((puranaItem) => [
      ...puranaItem,
      product
    ])
  }



  return (

    <div className="
      relative
      min-h-screen
      text-white
      pt-28
      px-6
      md:px-12
    ">


      {/* Heading */}

      <div className="text-center mb-16">


        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
          text-5xl
          md:text-6xl
          font-extrabold
          tracking-tight
          "
        >

          Explore Our{" "}

          <span
            className="
          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-indigo-500
          bg-clip-text
          text-transparent
          "
          >
            Products
          </span>

        </motion.h1>



        <p className="
          mt-5
          text-gray-400
          text-lg
          max-w-2xl
          mx-auto
        ">
          Discover premium products crafted for modern lifestyles.
          Find the perfect products that match your taste.
        </p>


      </div>





      {/* Product Grid */}


      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-8
      ">


        {
          product.map((e, index) => (


            <motion.div

              key={e.id}

              initial={{
                opacity: 0,
                y: 40
              }}

              animate={{
                opacity: 1,
                y: 0
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.05
              }}


              className="
              group
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-cyan-400/40
              hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]
              "

            >



              {/* Image */}


              <div
                className="
              h-72
              flex
              items-center
              justify-center
              p-8
              bg-gradient-to-b
              from-white/10
              to-transparent
              "
              >


                <img

                  src={
                    e.images?.[0]
                  }

                  alt={e.title}

                  className="
                h-full
                object-contain
                transition-all
                duration-500
                group-hover:scale-110
                group-hover:rotate-2
                "

                />

              </div>

              {/* Content */}


              <div className="p-6">


                <h2
                  className="
                text-lg
                font-semibold
                text-white
                line-clamp-2
                leading-7
                "
                >
                  {e.title}
                </h2>
                <div className="flex gap-3 mt-6 ">
                  <p
                    className="
                  text-2xl
                  font-bold
                  text-cyan-400
                  "
                  >
                    ₹ {e.price}
                  </p>
                  <button
                    onClick={() => navigate(`/product/${e.id}`)}
                    className="
    flex-1
    py-3
    rounded-xl
    bg-cyan-500
    text-black
    font-semibold
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:scale-[1.03]
    active:scale-95
    shadow-lg
    shadow-cyan-500/20
  "
                  >
                    View
                  </button>

                  <button
                    onClick={() => addToCart(e)}
                    className="
    flex-1
    py-3
    rounded-xl
    border
    border-cyan-400
    bg-transparent
    text-cyan-400
    font-semibold
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:text-black
    hover:scale-[1.03]
    active:scale-95
  "
                  >
                    Add to Cart
                  </button>

                </div>
              </div>
            </motion.div>
          ))
        }
      </div>
    </div>

  );
}