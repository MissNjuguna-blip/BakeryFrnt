import React, { useEffect, useState } from 'react'
import api from '../context/api/api'

const DelivererDashboard = () => {
  const [dashboard,setDashboard] = useState(null)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState("")

  const FetchDashboard = async ()=>{
    try {
      const res = await api.get("deliverer/dashboard")
      console.log(res);
      setDashboard(res.data)
    } catch (error) {
      console.log(error);
      setError("Failed to fetch dashboard data")
    }finally {
      setLoading(false)
    }
  }

  useEffect(()=> {
    FetchDashboard()
  },[])

  if (loading) return <p className="p-6 text-gray-500">Loading ...</p>
  if(error) return <p className="p-6 text-red-500">{error}</p>

  const {
    assigned_orders_count,
    assigned_orders,
    available,
    completed_deliveries,
    deliverer,
    pending_deliveries

  } = dashboard

  return (
    <div className="p-4 md:p-6 space-y-5 bg-gray-50 shadow min-h-screen">
      <div className="bg-white p-5 rounded">
        <h1 className="dash-header text-2xl font-bold">Deliverer Dashboard <span className="dash-icon m-2"><i class="bi bi-person-check-fill"></i></span></h1>
        <h5 className="font-medium dash-header text-base">Welcome, {deliverer}!</h5>
      </div>
      {/* cards */}
      <div className="flex grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-orange-50 p-5 rounded-2xl shadow-xl  border-l-5 border-amber-800">
          <h1 className="font-normal capitalize text-xl"> <span className="m-2 dash-icon"><i class="bi bi-clipboard-data-fill"></i></span>assigned orders:</h1>
          <p className="text-amber-900 font-bold text-lg">{assigned_orders_count}</p>
        </div>
        <div className="bg-green-50 p-5 rounded-2xl shadow-xl  border-l-5 border-green-800">
          <h1 className="font-normal capitalize text-xl text-green-800"> <span className="m-2 dash-icon"><i class="bi bi-check2-circle"></i></span>completed deliveries:</h1>
          <p className="text-green-900 font-bold text-lg">{completed_deliveries}</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded-2xl shadow-xl  border-l-5 border-yellow-800">
          <h1 className="font-normal capitalize text-xl text-yellow-800"> <span className="m-2 dash-icon"><i class="bi bi-clock-history"></i></span>pending deliveries:</h1>
          <p className="text-yellow-900 font-bold text-lg">{pending_deliveries}</p>
        </div>
        <div className="bg-orange-50 p-5 rounded-2xl shadow-xl  border-l-5 border-amber-800">
          <h1 className="font-normal capitalize text-xl"> <span className="m-2 dash-icon"><i class="bi bi-truck-front-fill"></i></span>available:</h1>
          <p className="text-amber-900 font-bold text-lg">{available}</p>
        </div>

      </div>
      {/* table */}
      <div className="bg-white rounded-2xl shadow p-6 mt-6">

        <h2 className="text-xl font-bold mb-4">
        Recent Deliveries
        </h2>

        <table className="w-full">
        <thead className="bg-gray-100">
        <tr>
        <th className="p-3 text-left font-normal">Address</th>
        <th className="p-3 font-normal">Customer</th>
        <th className="p-3 font-normal">Status</th>
        </tr>
        </thead>

        <tbody>
          {dashboard?.assigned_orders?.map((order)=>(
              <tr key={order.id}>
                  <td>{order.delivery_address}</td>
                  <td>{order.customer}</td>
                  <td>{order.status}</td>
              </tr>
          ))}
        </tbody>
        </table>

        </div>

    </div>
  )
}

export default DelivererDashboard