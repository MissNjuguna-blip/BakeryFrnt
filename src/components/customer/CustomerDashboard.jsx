import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../context/api/api'

const CustomerDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState("");
  const [profile,setProfile] = useState("")
  const [dashboard,setDashboard] = useState(null)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState("")

  const navigate = useNavigate()

  const FetchDashboard = async () => {
    try {
      const res = await api.get('customer/dashboard')
      console.log(res)
      setDashboard(res.data)
    } catch (error) {
      console.log(error)
      setError("Failed to fetch dashboard data")
      
    } finally {
      setLoading(false)
    }
  }

  const FetchProfile = async () => {
   try {
    const res = await api.get('center/auth/me')
    console.log(res)
    setProfile(res.data)
   } catch (error) {
    console.log(error)
   }
  }

  const HandleChange = async (e)=> {
    e.preventDefault()
    const data = {address}
    try{
      if (editingId) {
        const res = await api.put(`customer/address/${editingId}/`, data)
        console.log(res)
        setDashboard(prev => ({
          ...prev,
          address: res.data.address
        }))
        setEditingId("")
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    FetchProfile()
  },[])

  useEffect (()=>{
    FetchDashboard()
  },[])
  

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const totalAmount = dashboard.recent_orders?.reduce(
  (total, order) => total + Number(order.total_amount),
  0
  );

  return (
    <div ClassName = 'p-4 md:p-6 space-y-5 bg-gray-50 shadow min-h-screen'>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex">
          <div className="col-span-2 dash-card rounded-xl px-2 py-2 bg-gradient-to-r from-amber-600 to-amber-900">
              <div className="bg-yellow-50 rounded-full flex flex-col ml-10 p-3 m-2 w-15 h-15 items-center">
                  <i class="bi bi-person dash-icon text-4xl"></i>
                  
              </div>
                   <p className="profile text-xl font-normal text-white p-3">{profile.username}</p>
                  <p className="profile text-xl font-normal text-white p-3">{profile.email}</p>
          </div>
          <div className="col-span-10 rounded-xl px-2 py-2 font-bold bg-white/40">
            <h1 className="text-3xl profile-header font-bold">Welcome,{dashboard.customer}</h1>
            <p className="profile-header text-xl font-light">Here's what happening in your account</p>
            <div className="flex flex-wrap gap-4 mt-4">
            <div className="rounded-xl min-w-[200px] shadow-lg col-span-2 border-l-5 border-amber-900 p-4 m-2 bg-white">
                <h3 className="profile-header font-medium"><span className="profile-header p-2"><i className="bi bi-clipboard-check-fill"></i></span>Total Orders</h3>
                <p className="profile-header text-lg">{dashboard.total_orders}</p>
            </div>
            <div className="rounded-xl min-w-[200px] shadow-lg col-span-2 border-l-5 bg-green-200 border-green-500 p-4 m-2 bg-white">
                <h3 className="profile-header font-medium"><span className="profile-header p-2"><i className="bi bi-truck-front-fill"></i></span>Received Orders</h3>
                <p className="profile-header text-lg">{dashboard.received_orders}</p>
            </div>
            <div className="rounded-xl min-w-[200px] shadow-lg col-span-2 border-l-5 bg-green-200 border-green-500 p-4 m-2 bg-green-200">
                <h3 className="profile-header font-medium"><span className="text-green-700 p-2"><i className="bi bi-bell-fill"></i></span>Ready Orders</h3>
                <p className="profile-header text-lg text-green-500">{dashboard.ready_orders}</p>
            </div>
            <div className="rounded-xl min-w-[200px] shadow-lg col-span-2 border-l-5 bg-red-200 border-red-500 p-4 m-2 bg-red-200">
                <h3 className="profile-header font-medium"><span className="text-red-700 p-2"><i class="bi bi-x-circle-fill"></i></span>Cancelled Orders</h3>
                <p className="profile-header text-lg text-red-500">{dashboard.cancelled_orders}</p>
            </div>
          </div>
          </div>
        
        </div>
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 flex m-3">
          <div className="col-span-8 bd-white/80 shadow-xl rounded-xl p-4 m-2">
                {/* Category */}
                <div className="flex flex-row justify-between items-center">
                  <h1 className="text-extrabold dash-header text-4xl text-left ml-2 m-2">Gallery </h1>
                  <span className="text-lg text-right mr-12"><button onClick={() => navigate("/customer-dashboard/gallery")} className="border border-amber-500 bg-amber-100 text-amber-600 rounded-3xl px-1">View all</button></span>
                </div>
                <div className="flex gap-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                      {dashboard.featured_products?.map((product) => (
                          <div
                              key={product.id}
                              onClick={() => navigate("/customer-dashboard/gallery")}
                              className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                          >
                              {/* Image */}
                              <div className="overflow-hidden">
                                  <img
                                      src={`http://127.0.0.1:8000${product.image}`}
                                      alt={product.name}
                                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                                  />
                              </div>

                              {/* Details */}
                              <div className="p-4">
                                  <div className="flex justify-between items-center">
                                      <h3 className="text-lg font-semibold">
                                          {product.name}
                                      </h3>

                                      {/* Heart */}
                                      <button
                                          type="button"
                                          onClick={(e) => {
                                              e.stopPropagation();
                                          }}
                                      >
                                          {product.is_favorite ? (
                                              <i className="bi bi-heart-fill text-red-500 text-xl"></i>
                                          ) : (
                                              <i className="bi bi-heart text-gray-500 text-xl"></i>
                                          )}
                                      </button>
                                  </div>

                                  <p className="text-amber-700 font-bold mt-2">
                                      KES {product.price}
                                  </p>

                                  {/* View gallery hint */}
                                  <p className="mt-3 text-sm text-amber-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                      View gallery →
                                  </p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
                    {/* Recent Orders */}
                <div className="mt-6 bg-white rounded-xl shadow-lg p-5">

                  <div className="flex justify-between items-center mb-4">

                    <h2 className="text-2xl font-bold text-gray-800">
                      Recent Orders
                    </h2>

                    <button onClick={() => navigate("/customer-dashboard/order")}
                      className="text-amber-700 font-semibold hover:underline"
                    >
                      View All →
                    </button>
                  </div>


                  <div className="space-y-4">
                    {dashboard.recent_orders?.length > 0 ? (
                      dashboard.recent_orders.map((order) => (
                        <div
                          key={order.id}
                          className="border rounded-xl p-4 hover:shadow-md transition"
                        >
                          {/* Order Items */}
                          {order.items?.map((item) => (

                            <div
                              key={item.id}
                              className="flex items-center gap-3 mb-3"
                            >
                              <img
                                src={`http://127.0.0.1:8000${item.image}`}
                                alt={item.product_name}
                                className="w-16 h-16 rounded-lg object-cover"
                              />
                              <div>
                                <h3 className="font-semibold text-gray-800">
                                  {item.product_name}
                                </h3>

                                <p className="text-sm text-gray-500">
                                  Quantity: {item.quantity}
                                </p>

                              </div>
                            </div>
                          ))}

                          {/* Order Details */}
                          <div className="flex justify-between items-center border-t pt-3 mt-3">
                            <p className="text-gray-500 text-sm">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                            <p className="font-bold text-amber-700">
                              KES {order.total_amount}
                            </p>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium
                              ${
                                order.status === "delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "preparing"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : order.status === "cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-center">
                        No recent orders found.
                      </p>
                    )}
                  </div>
                </div>
              </div>
      

          <div className="col-span-4 bg-white/80 shadow-xl rounded-xl p-4 m-2">
                  <div className="dash-header text-left font-bold">Your Amount</div>
                  <div className="rounded-xl bg-amber-600 text-white p-2">
                    <h1 className="text-light font-semibold"><span className="text-white p-2"><i class="bi bi-cash-stack text-xl"></i></span>Current Amount</h1>
                    <p className="text-white text-2xl font-bold p-2 mr-3">Kes {totalAmount}</p>
                    <p className="text-white text-xl font-bold p-2 mr-3">📞 {dashboard.phone}</p>
                    <p className="mt-20"></p>
                  </div>
                  <div className="bg-white/80 shadow-xl mt-4">
                    <h1 className="text-2xl font-bold text-amber-600 text-left p-2 m-3">Your Address</h1>
                    <div className="flex justify-between items-center p-2 m-2">
                    <h5 className="font-bold mr-2"> <span className="text-amber-600 text-xl m-2"><i class="bi bi-geo-alt-fill"></i></span>{dashboard.address}</h5>
                    <button
                      onClick={() => setShowForm(true)} className="bg-amber-100 border border-amber-500 text-amber-800 rounded-2xl px-2 py-1">Change</button>
                    </div>
                    {showForm && (
                      <form onSubmit={HandleChange} className="mt-4">
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Enter new address"
                          className="border p-2 rounded w-full m-2 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />

                        <div className="mt-3 flex gap-2">
                          <button
                            type="submit"
                            className="bg-amber-100 text-amber-800 px-4 py-2 rounded-xl m-2"
                          >
                            Save
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="bg-amber-100 text-amber-800 px-2 py-2 rounded-xl border border-amber-500"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}

                    <p className="dash-header text-md m-2 p-3 font-semibold">
                    📍New place, same great service. Update your address and we'll take care of the rest.</p>
                  </div>
                  
                  </div>
                  
          </div>
    </div>
    
          
    
  
  )
}

export default CustomerDashboard
