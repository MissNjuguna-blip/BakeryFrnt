import React from 'react'
import { useContext, useState } from "react"
import api from "./context/api/api"
import { useNavigate } from "react-router-dom"
import { AuthContext } from './context/AuthContext'

const Login = () => {

    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    
    const{setToken,setUser} = useContext(AuthContext)

      //ui hooks
    const [loading,setLoading] = useState(false)
    const [error,setError] =useState("")
    const [success] = useState("")

        //hook to allow programatic redirects
    const navigate = useNavigate()


    //function to handle our login request
    const handleLogin = async(e) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        //prepare to send data to send to backend
        const data = {username,password}
        try {
            const res = await api.post("center/auth/login/", data)
            console.log("Response",res) 
            setLoading(false)

            //handle incese wrong credentials
            if (res.data.error){
                setError(res.data.error)
            }
            //if right credentials
            const {access_token,refresh,role,username}= res.data
            // console.log(access_token)

            //CREATING USER OBJECT
            const userData = {username,role}

            //save to our token
            setToken(access_token)
            setUser(userData)

            //saving to the local storage
            localStorage.setItem("access_token", access_token)
            localStorage.setItem("refresh",refresh)
            localStorage.setItem("user", JSON.stringify(userData))

            if (role == 'ADMIN') {
                navigate('/admin-dashboard')
            } else if (role == 'DELIVERER') {
                navigate('/deliverer-dashboard')
            } else if (role == 'CUSTOMER') {
                navigate('/customer-dashboard')
            }

        } catch (error) {
            setLoading(false)
            setError("Error",error)
        }

    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <form onSubmit={handleLogin} className="card bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
        <button type='button' onClick={()=>navigate("/")} className='font-bold mr-15'><i class="bi bi-arrow-left m-2"></i><span className="text-gray-900 text-sm">Back Home</span></button>
            <h1 className="form-header text-3xl font-bold text-center mb-6">Log In</h1>
            {/* our hook messages */}
            {success && <div className="mb-4 text-green-600 bg-green-100 p-2 rounded text-sm text-center">{success}</div>}

            {error && <div className="mb-4 text-red-600 bg-red-100 p-2 rounded text-sm text-center">{success}</div>}

            <input 
            type="text" 
            placeholder="Username" 
            required 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-700 focus:border-red-700 transition" 
            value = {username} onChange={(e)=>setUsername(e.target.value)} />

            <input 
            type="password" 
            placeholder="Password" 
            required 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-amber-700 focus:border-amber-700 transition mt-5" 
            value = {password} onChange={(e)=>setPassword(e.target.value)} />

            <button type="submit"
            disabled={loading}
            className="submit-button w-full mt-5 text-white p-2 rounded-lg ">
                {loading ? "Logging in":"Log In"}
            </button>

            <p onClick={()=>navigate('/signup')} className='text-blue-400 text-sm text-underline p-2'>Have no account ? SignUp</p>
        </form>
    </div>
  )
}

export default Login;