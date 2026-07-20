import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MoveLeftIcon, MoveRightIcon } from "lucide-react";
import axios from "axios";


export default function ProductsDetails() {

  const { id } = useParams();

  const [productData, setProductData] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);


  useEffect(() => {

    axios
      .get(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => {
        setProductData(res.data);
      });

  }, [id]);


  function handleImage(direction) {

    if(direction === "forward") {

      if(imageIndex < productData.images.length - 1){
        setImageIndex(imageIndex + 1);
      }

    }


    if(direction === "backward") {

      if(imageIndex > 0){
        setImageIndex(imageIndex - 1);
      }

    }

  }



  if(!productData){
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        <h1 className="text-3xl">
          Loading...
        </h1>
      </div>
    )
  }



  return (

    <div className="
    min-h-screen
    bg-gradient-to-b
    from-black
    via-zinc-950
    to-black
    text-white
    pt-32
    px-6
    ">


      <div className="
      max-w-6xl
      mx-auto
      grid
      md:grid-cols-2
      gap-12
      ">



        {/* Image */}

        <div className="
        bg-white
        rounded-3xl
        h-[500px]
        flex
        items-center
        justify-center
        relative
        ">


          <img
            src={productData.images[imageIndex]}
            alt={productData.title}
            className="
            h-[400px]
            object-contain
            "
          />



          <button
            onClick={()=>handleImage("backward")}
            className="
            absolute
            left-5
            bg-black
            p-3
            rounded-full
            "
          >
            <MoveLeftIcon/>
          </button>



          <button
            onClick={()=>handleImage("forward")}
            className="
            absolute
            right-5
            bg-black
            p-3
            rounded-full
            "
          >
            <MoveRightIcon/>
          </button>


        </div>





        {/* Details */}

        <div className="flex flex-col justify-center">


          <h1 className="
          text-5xl
          font-bold
          mb-5
          ">
            {productData.title}
          </h1>


          <p className="
          text-gray-400
          text-lg
          leading-8
          ">
            {productData.description}
          </p>



          <h2 className="
          text-4xl
          font-bold
          text-purple-400
          mt-6
          ">
            ${productData.price}
          </h2>



          <p className="text-gray-500 mt-3">
            Category : {productData.category.name}
          </p>



          <button
          className="
          mt-8
          w-fit
          px-10
          py-3
          bg-white
          text-black
          rounded-full
          font-bold
          hover:bg-purple-500
          hover:text-white
          transition
          ">
            Add To Cart
          </button>


        </div>


      </div>


    </div>

  )
}