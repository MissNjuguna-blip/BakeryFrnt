import React, { useEffect, useState } from 'react'
import api from '../context/api/api'
import { motion } from "framer-motion"
import { useNavigate } from 'react-router-dom'

const Favorite = () => {
    const [active,setActive] = useState(0)
    const [products,setProducts] = useState([])
    const [favorite,setFavorite] = useState([])
    const [loading,setLoading] = useState(true)
    const navigate = useNavigate()

    const FetchProducts = async () => {
        try {
           const res = await api.get("products/product") 
           console.log(res.data)
           setProducts(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const FetchFavorite = async () => {
        try {
            const res = await api.get("favorite/favorites")
            console.log(res.data)
            setFavorite(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect (()=>{
        FetchProducts()
    },[])

    useEffect(()=>{
        FetchFavorite()
    },[])

    // Automatically move to next image
    useEffect(() => {
        if (favorite.length <= 1) return;

        const interval = setInterval(() => {
        setActive((prev) => (prev + 1) % favorite.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [favorite.length]);

    // Next button
    const nextSlide = () => {
        setActive((prev) => (prev + 1) % favorite.length);
    };

    // Previous button
    const previousSlide = () => {
        setActive(
        (prev) => (prev - 1 + favorite.length) % favorite.length
        );
    };

    const handleOrderNow = (product) => {
    if (!product) return;

    navigate("/customer-dashboard/order", {
          state: {
              product: {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
              },
          },
      });
  };

    if (loading) {
        return (
        <div className="text-center p-10">
            Loading favorites...
        </div>
        );
    }

    if (favorite.length === 0) {
        return (
        <div className="text-center p-10">
            No favorite products.
        </div>
        );
    }

    

  return (
    <div className="w-full min-h-screen bg-gray-50 py-10">
        {/* Header */}
      <div className="flex items-center p-4 mb-5">
        <button
          onClick={() => navigate(-1)}
          className="text-3xl mr-4"
        >
          <i className="bi bi-arrow-left-circle-fill"></i>
        </button>

        <h1 className="dash-header text-4xl">
          My Favorites
        </h1>
      </div>


      {/* 3D Carousel */}
      <div
        className="relative h-[450px] w-full flex items-center justify-center overflow-hidden"
        style={{
          perspective: "1200px",
        }}
      >

        {favorite.map((item, index) => {

            const product = products.find(
            (product) => product.id === item.product
            );
          // Distance from the active image
          let offset = index - active;

          // Make carousel circular
          if (offset > favorite.length / 2) {
            offset -= favorite.length;
          }

          if (offset < -favorite.length / 2) {
            offset += favorite.length;
          }

          const isActive = offset === 0;

          return (
            
            <div
      key={item.id}
      onClick={() => setActive(index)}
      className="absolute w-64 h-80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
      style={{
        transform: `
          translateX(${offset * 230}px)
          translateZ(${isActive ? 100 : -100}px)
          rotateY(${offset * -25}deg)
          scale(${isActive ? 1 : 0.75})
        `,
        opacity: Math.abs(offset) > 2
          ? 0
          : isActive
          ? 1
          : 0.5,
        zIndex: 10 - Math.abs(offset),
        transition: "all 0.8s ease",
      }}
    >
        

      <img
        src={product?.image}
        alt={product?.name || "Favorite"}
        className="w-full h-full object-cover"
      />

      <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 text-white">
          <h2 className="text-xl font-bold">
              {product?.name}
          </h2>
          <p className="mt-1 text-lg font-semibold text-amber-300">
              KSh{" "}
              {Number(product?.price || 0).toLocaleString("en-KE", {
                  minimumFractionDigits: 2,
              })}
          </p>
          <button
              type="button"
              onClick={(e) => {
                      e.stopPropagation();
                      handleOrderNow(product);
                  }}
                  className="mt-3 w-full rounded-xl bg-amber-600 px-4 py-3 font-semibold text-white transition hover:bg-amber-700"
              >
                  🛒 Order Now
              </button>

          </div>

    </div>

          );
        })}

        {/* Previous Button */}
        <button
          onClick={previousSlide}
          className="absolute left-5 z-20 bg-black/60 text-white w-12 h-12 rounded-full text-2xl"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-5 z-20 bg-black/60 text-white w-12 h-12 rounded-full text-2xl"
        >
          ❯
        </button>

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-5">

        {favorite.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={`w-3 h-3 rounded-full ${
              active === index
                ? "bg-amber-700"
                : "bg-gray-300"
            }`}
          />
        ))}

      </div>

    </div>
  )
}

export default Favorite
