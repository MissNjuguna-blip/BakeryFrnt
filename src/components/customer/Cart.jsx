import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart,setCart] = useState()
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart =
        JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

      const increaseQuantity = (id) => {
        const updatedCart = cart.map(item =>
            item.id === id
                ? {
                    ...item,
                    quantity: item.quantity + 1
                }
                : item
        );
        setCart(updatedCart);
        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
            );
        };

    const decreaseQuantity = (id) => {
        const updatedCart = cart
            .map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity - 1
                    }
                    : item
            )
            .filter(item => item.quantity > 0);
        setCart(updatedCart);
        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
          );
        };
    const removeItem = (id) => {
        const updatedCart =
            cart.filter(item => item.id !== id);
        setCart(updatedCart);
        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
          );
        };

        
    const handleCheckout = async () => {
          const orderData = {
            items: cart.map(item => ({
              product: item.id,
              quantity: item.quantity
            }))
          };
          
          try {
            await api.post(
              "orders/",
              orderData
            );
            
            localStorage.removeItem("cart"); 
            setCart([]); 
            alert("Order placed successfully!");    
          } catch (error) {   
            console.log(error);
          }
        };
        

        
        
    const total = cart?.reduce(
        (sum, item) =>
            sum + Number(item.price) * item.quantity,
        0
    );
  return (
      <div className="p-3 bg-gray-50 min-h-screen">
        <h1 className="text-3xl dash-header p-2 m-2"><span>
        <button onClick={()=> navigate(-1)} className="dash-ison text-3xl bg-none rounded-full p-2 mr-auto"><i class="bi bi-arrow-left-circle-fill"></i></button>
        </span>My Cart</h1>

        <div className="p-2">  
              {cart?.length === 0 ? (
                <p className="dash-header text-lg">Your cart is empty.</p>
              ) : (
                <div className="space-y-4 flex p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 m-2 gap-4">
                  {cart?.map((item) => (
                    <div
                      key={item.id}
                      className="bg-gray-200 rounded-xl shadow-xl p-4"
                    >
                      <div className=" gap-4">

                        {/* Image */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className=" cart-image w-32 h-32 md:w-48 md:h-48 rounded-lg object-cover"
                        />

                        {/* Product details */}
                        <div className="m-2">
                          <h3 className=" dash-header font-bold text-lg md:text-xl">
                            {item.name}
                          </h3>

                          <p className="text-gray-500">
                            {new Date().toLocaleDateString()}
                          </p>

                          <p className="text-gray-500">
                            {new Date().toLocaleTimeString()}
                          </p>

                          <p className="dash-header font-semibold mt-2">
                            KES {item.price}
                          </p>
                          <div className="flex">
                          <button onClick={()=>increaseQuantity(item.id)} className="mr-7 dash-icon text-3xl"><i className="bi bi-cart-plus-fill"></i><p className="text-xs">Add</p></button>
                          <span><p className='dash-header text-xl'>{item.quantity} items</p></span>
                          <button onClick={()=>decreaseQuantity(item.id)} className="ml-7 dash-icon text-3xl"><i className="bi bi-cart-dash-fill"></i><p className="text-xs">Minus</p></button>
                          </div>
                        </div>

                        {/* Buttons */}

                      </div>
                        <div className="flex gap-2">
                          <button
                            onClick={()=>navigate("/customer-dashboard/order")}
                            className="bg-amber-100 border border-amber-800 text-amber-800 rounded-xl px-4 py-2 m-2 mr-auto"
                          >
                            Order Now
                          </button>
                          {/* <div className="flex"></div> */}
                          <button  onClick={()=>removeItem(item.id)} className="text-red-500 text-2xl m-3"><i class="bi bi-trash-fill"></i><span className="text-sm"></span></button>
                        </div>
                    </div>
                  ))}
                </div>
              )}
        </div>
      </div>
  )
}

export default Cart
