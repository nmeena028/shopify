import React from "react";

export default function Cart({ cart, setCart }) {

  const totalAmount = cart.reduce((total, item) => total + item.price, 0);

  function removeItem(id) {
    setCart((currentCart)=> currentCart.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen pt-28 px-6 md:px-12 text-white">

      {/* Heading */}

      <h1 className="text-5xl font-bold text-center mb-12">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <div className="flex justify-center items-center h-[60vh]">
          <h2 className="text-2xl text-gray-400">
            Your Cart is Empty 🛒
          </h2>
        </div>

      ) : (

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">

          {/* LEFT SIDE */}

          <div className="lg:col-span-8 space-y-5">

            {cart.map((product) => (

              <div
                key={product.id}
                className="
                bg-white/5
                border
                border-white/10
                rounded-2xl
                backdrop-blur-xl
                p-6
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:shadow-[0_0_35px_rgba(34,211,238,.18)]
                "
              >

                <div className="flex flex-col md:flex-row gap-6">

                  {/* Image */}

                  <div
                    className="
                    w-full
                    md:w-48
                    h-48
                    bg-white/5
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    "
                  >

                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="
                      h-40
                      object-contain
                      transition
                      duration-300
                      hover:scale-105
                      "
                    />

                  </div>

                  {/* Details */}

                  <div className="flex-1 flex flex-col justify-between">

                    <div>

                      <h2
                        className="
                        text-2xl
                        font-semibold
                        leading-8
                        "
                      >
                        {product.title}
                      </h2>

                      <p
                        className="
                        text-3xl
                        font-bold
                        text-cyan-400
                        mt-6
                        "
                      >
                        ₹ {product.price}
                      </p>

                    </div>

                    <div className="mt-8 flex gap-4">

                      <button
                        onClick={() => removeItem(product.id)}
                        className="
                        px-6
                        py-3
                        rounded-xl
                        border
                        border-red-500
                        text-red-400
                        font-semibold
                        transition-all
                        duration-300
                        hover:bg-red-500
                        hover:text-white
                        "
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* RIGHT SIDE STARTS HERE */}

          <div className="lg:col-span-4">

            <div
              className="
              sticky
              top-28
              bg-white/5
              border
              border-white/10
              backdrop-blur-xl
              rounded-2xl
              p-8
              "
            >

              <h2
                className="
                text-2xl
                font-bold
                border-b
                border-white/10
                pb-4
                mb-6
                "
              >
                Price Details
              </h2>

              <div className="space-y-5">

                <div className="flex justify-between text-gray-300">
                  <span>Total Items</span>
                  <span>{cart.length}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>₹ {totalAmount}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span className="text-green-400">
                    FREE
                  </span>
                </div>

                <hr className="border-white/10" />

                <div className="flex justify-between">

                  <h3 className="text-2xl font-bold">
                    Total
                  </h3>

                  <h3 className="text-2xl font-bold text-cyan-400">
                    ₹ {totalAmount}
                  </h3>

                </div>

                <button
                  className="
                  w-full
                  mt-6
                  py-4
                  rounded-xl
                  bg-cyan-500
                  text-black
                  font-bold
                  text-lg
                  transition-all
                  duration-300
                  hover:bg-cyan-400
                  hover:scale-[1.02]
                  active:scale-95
                  "
                >
                  Checkout
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}