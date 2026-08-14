import React, { useContext, useState } from 'react'
import api from './context/api/api'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './context/AuthContext'


const SignUp = () => {
    const {setToken,setUser} = useContext(AuthContext)
    //needed data
    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    const [role,setRole] = useState("")
    const [email,setEmail] =useState("")
    const [address,setAddress] =useState("")
    const [phone,setPhone] = useState("")

    //ui hooks
    const [loading,setLoading] = useState(false)
    const [error,setError] =useState("")
    const [success,setSuccess] = useState("")

    const navigate = useNavigate()
    
    const HandleSignup = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        const data = {
            username,
            email,
            password,
            role,
            address,
            phone
        };

        console.log("Sending signup data:", data);

        try {

            const res = await api.post(
                "center/auth/signup/",
                data
            );

            console.log("Signup response:", res.data);

            setLoading(false);

            if (res.data.error) {
                setError(res.data.error);
                return;
            }

            setSuccess(
                res.data.message || "Account created successfully!"
            );

            /*
             * Signup endpoint currently does NOT return
             * access_token or refresh tokens.
             *
             * Therefore, don't try to save them here.
             */

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {

            setLoading(false);

            console.log(
                "Signup error:",
                error.response?.data
            );

            setError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Signup failed."
            );
        }
    };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <form onSubmit={HandleSignup}  className='shadow-xl card bg-amber-50 p-8 rounded-lg shadow-xl w-full max-w-sm'>
             {/* our hook messages */}
            {success && <div className="mb-4 text-green-600 bg-green-100 p-2 rounded text-sm text-center">{success}</div>}

            {error && <div className="mb-4 text-red-600 bg-red-100 p-2 rounded text-sm text-center">{error}</div>}
            
            <h1 className="text-3xl form-header font-bold text-center">Sign Up</h1>
            <input 
            type="text" 
            required 
            placeholder='Enter Username' 
            className='w-full m-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-700 focus:border-red-700 transition'
            value={username}
            onChange={(e) => setUsername(e.target.value)}/>

            <input 
            type="email" 
            required 
            placeholder='Enter email' 
            className='w-full m-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-700 focus:border-red-700 transition'
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>

            <input 
            type="password" 
            required 
            placeholder='Enter Password' 
            className='w-full m-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-700 focus:border-red-700 transition'
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>

            <input 
            type="text" 
            required 
            placeholder='Enter Address' 
            className='w-full m-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-700 focus:border-red-700 transition'
            value={address}
            onChange={(e) => setAddress(e.target.value)}/>

            <input
            type="tel"
            required
            placeholder="Enter phone number"
            className="w-full m-2 px-4 py-3 border border-gray-300 rounded-lg"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}/>

            <select name="" id="" className='select' value={role}
            onChange={(e) => setRole(e.target.value)}>
                <option value="ADMIN">Baker</option>
                <option value="CUSTOMER">Client</option>
            </select>

            <button type="submit"
            disabled={loading}
            className="submit-button m-2 w-full mt-5 text-white p-2 rounded-lg ">
                {loading ? "Signing In..":"Sign In"}
            </button>

            <p onClick={()=>navigate('/login')} className='text-blue-400 text-sm text-underline p-2'>Already have an account? Log In</p>

        </form>
    </div>
  )
}

export default SignUp