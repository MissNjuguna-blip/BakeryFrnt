import React, { useEffect, useState } from 'react'
import api from '../context/api/api'

const Gallery = () => {
  const [favorite,setFavorite] = useState([])
  const [category,setCategory] = useState("All")
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState("")

    // Fetch my products
  const FetchProduct = async () => {
    try {
      const res = await api.get ("products/product")
      console.log(res.data)
      setProducts(res.data)
    } catch (error) {
      console.log(error)
      setError("Failed to load error")
    } finally {
      setLoading(false)
    }
  }
  // Cart Logic
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);


  const addToCart = (product) => {

  setCart((prevCart) => {
    const existingItem = prevCart.find(
      item => item.id === product.id
    );
    let updatedCart;
    if(existingItem){
      updatedCart = prevCart.map(item =>
        item.id === product.id
          ? {...item, quantity:item.quantity + 1}
          : item
      );
    } else {
      updatedCart = [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity:1
        }
      ];
    }
    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
    return updatedCart;
  });

};
  useEffect(() => {
    FetchProduct()
    
  },[])

  // Favorite logic
  const FetchFavorite = async ()=>{
    try {
      const res = await api.get("favorite/favorites")
      console.log(res.data)
      setFavorite(res.data)
    } catch (error) {
      console.log(error)
      setError("Failed to fetch Favorites")
    } finally {
      setLoading(false)
    }
  }

  useEffect (()=>{
    FetchFavorite()
  },[])

  const isFavorite = (productId) => {
  return favorite.some(
        (favorite) => favorite.product === productId
      );
      };

      const toggleFavorite = async (product) => {
      try {
        const existing = favorite.find(
          (favorite) => favorite.product === product.id
        );

        if (existing) {
          await api.delete(`favorite/favorites/${existing.id}/`);

          setFavorite((prev) =>
            prev.filter((favorite) => favorite.id !== existing.id)
          );

        } else {
          const res = await api.post("favorite/favorites/", {
            product: product.id,
          });

          setFavorite((prev) => [...prev, res.data]);
        }
      } catch (error) {
        console.log(error);
      }
    };

  if (loading) {return <p>Loading...</p>}
  if (error) {return <p>{error}</p>}

    // Divide to categories
  const CategoryNames = {
    1:"Cake",
    2:"Bread",
    3:"Cupcakes",
    4:"Cookies",
    5:"Drinks",
    6:"Donuts"
  }
  const filteredProducts =
  category === "All"
    ? products
    : products.filter(
        (product) =>
          CategoryNames[product.category] === category
      );


  return (
    <div className="p-3 bg-gray-50 min-h-screen">
      <h1 className="dash-header text-5xl text-left m-2">Gallery</h1>

      <div className="overflow-x-auto no-srollbar">
          <div className="flex gap-3 min-w-max py-2 md:gap-10">

            {["Cake", "Bread", "Cupcakes","Cookies","Drinks","Donuts"].map((category) => (
              <button
                key={category}
                onClick={() => setCategory(category)}
                className={`px-5 py-2 rounded-full transition
                  ${
                    category === category
                      ? "bg-amber-700 text-white"
                      : "bg-gray-200 hover:bg-amber-100"
                  }`}
                >
                {category}
              </button>
                ))}

          </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 m-2">
        
        {products.length === 0? (<p>No Products Available</p>):(
          filteredProducts.map((product) => (
          <div key={product.id} className=" m-2 p-2 rounded-xl shadow-lg bg-white overflow-hidden hover:shadow-lg transition">
              <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover rounded-xl shadow-xl"
            />

            <div className="p-4">
              <h2 className="dash-header text-2xl font-semibold">{product.name}</h2>

              <p className="dash-header text-sm ">{product.description}</p>

              <p className="dash-header text-sm">Kes {product.price}</p>

            <div className="flex">              
              <button onClick={() => addToCart(product)} className="rounded-xl bg-amber-900 text-white p-2 hover:bg-amber-600 shadow-lg transition"><i className="bi bi-bag-heart-fill text-white text-base m-2"></i>Add to Cart</button>

              <button onClick={() => toggleFavorite(product)} className='ml-auto'>
                {isFavorite(product.id) ? (
                  <i className="bi bi-heart-fill text-red-500 text-xl"></i>
                ) : (
                  <i className="bi bi-heart text-gray-500 text-xl"></i>
                )}
              </button>
            </div>

            </div>

          </div>
        ))
        )}
      </div>
    </div>
  )
}

export default Gallery
