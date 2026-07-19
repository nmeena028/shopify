import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {

  const [product, setProduct] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProduct(res.data);
      });
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white pt-28 px-6 md:px-12">

      {/* Heading */}
      <div className="text-center mb-14">

        <h1 className="text-5xl md:text-6xl font-bold">
          Explore Our 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            {" "}Products
          </span>
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Discover premium products crafted for your lifestyle
        </p>

      </div>


      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {
          product.map((e)=>(
            
            <div
              key={e.id}
              className="
              group
              bg-zinc-900
              rounded-3xl
              overflow-hidden
              border border-zinc-800
              hover:border-purple-500
              transition-all
              duration-300
              hover:-translate-y-2
              shadow-xl
              "
            >

              {/* Image */}
              <div className="bg-white h-72 flex items-center justify-center p-6">

                <img
                  src={e.image}
                  alt={e.title}
                  className="
                  h-full
                  object-contain
                  group-hover:scale-110
                  transition duration-500
                  "
                />

              </div>


              {/* Content */}
              <div className="p-6">

                <h2 className="text-lg font-semibold line-clamp-2">
                  {e.title}
                </h2>


                <div className="flex justify-between items-center mt-5">

                  <p className="text-xl font-bold text-purple-400">
                    ${e.price}
                  </p>


                  <button
                    className="
                    px-5
                    py-2
                    rounded-full
                    bg-white
                    text-black
                    font-semibold
                    hover:bg-purple-500
                    hover:text-white
                    transition
                    "
                  >
                    Buy
                  </button>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}