import React, { useEffect, useState } from 'react'
import api from '../context/api/api'

const AddOrders = () => {
    const [loading,setLoading] = useState(true)
    const [success,setSuccess] = useState("")
    const [error,setError] = useState("")
    const [dashboard,setDashboard] = useState(null)

    const [customer,setCustomer] = useState("")
    const [address,setAddress] = useState("")
    const [date,setDate] = useState("")
    const [phone,setPhone] = useState("")

    const FetchDashboard = async () => {
       try {
        const res = await api.get("/deliverer/dashboard/")
        console.log(res);
        setDashboard(res.data)
       } catch (error) {
        console.log(error);
       } finally {
        setLoading(false)
       }
    }

    useEffect (() => {
        FetchDashboard()
    },[])

    const HandleSubmit = async() => {
        e.preventDefault()
        setLoading(true)
        setError("")
        setMessage("")

        //preparing our data
        const data = {
            customer:customer,
            address: address,
            phone:phone
        }
        console.log(data);
        try {
            const res = await api.post("deliverer/Orders/add",data)
            console.log(res)
            setLoading(false)
            if (res?.data.error) {
                setLoading(false)
                setSuccess("")
                setError(res?.data?.error)
                return
            }
            // // Success
            // setMessage("Milk collection recorded successfully.");
            // setNationalId("");
            // setLiters("");
            // setSession("");
            // setLoading(false);

            setSuccess(`${res?.data?.message}for ${res?.data?.farmer}`)
            setCustomer("");
            setAddress("");
            setPhone("");
            FetchDashboard()

        } catch (error) {
            setError(error.response?.data?.message)
            setLoading(false)
        }
    }

  return (
    <div className="min-h-screen space-y-3">
        <div className="shadow-xl rounded p-2 m-2 items-center justify-center">
            <h2 className="form-header font-bold text-center">Add your Orders</h2>
            <div className="flex order-cards">
                <div className="order-card text-center shadow-lg rounded-2xl border-l-5 ">
                    <p className="stat-label">Orders</p>
                    <p className="stat-value">{dashboard?.assigned_order}</p>
                </div>
                <div className="bg-yellow-200 text-center shadow-lg rounded-2xl text-yellow-700 border-l-5 border-yellow-500">
                    <p className="stat-label">Pending</p>
                    <p className="stat-value">{dashboard?.pending_deliveries}</p>
                </div>
                <div className="bg-green-200 text-center shadow-lg rounded-2xl text-green-700 border-l-5 border-green-500">
                    <p className="">Completed</p>
                    <p className="">{dashboard?.completed_deliveries}</p>
                </div>
            </div>
            {success && <div className="mt-5 p-3 rounded-lg bg-green-100 text-green-700"><p>Orders added successful</p></div>}
            {error && <div className="mt-5 p-3 rounded-lg bg-red-100 text-red-700">{error}</div>}
            <form action="" className="rounded-xl shadow-xl bg-gray-100">
                <div>
                    <label htmlFor="" className=''>Customer's Name</label>
                    <input type="text"
                    placeholder='Enter Customers name'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition'
                    required
                    value = {customer}
                    onChange={(e)=>setCustomer(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="" className=''>Customer's Address</label>
                    <input type="text"
                    placeholder='Enter Customers Address'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition'
                    required
                    value = {address}
                    onChange={(e)=>setAddress(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="" className=''>Customer's Phone Number</label>
                    <input type="text"
                    placeholder='Enter Customers Phone Number'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition'
                    required
                    value = {phone}
                    onChange={(e)=>setPhone(e.target.value)} />
                </div>

                 <button className="submit-button py-3 px-3 mt-4" type="submit" disabled={loading}>{loading ? "Saving...":"Record Collection"}</button>
                
            </form>
        </div>
    </div>
  )
}

export default AddOrders