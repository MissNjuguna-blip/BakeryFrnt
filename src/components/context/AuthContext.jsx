import { jwtDecode } from "jwt-decode";
import { createContext, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const navigate = useNavigate()

    //intial statw auth by loading the token
    const [token,setToken] = useState(
        ()=>localStorage.getItem("access_token") || ""
    )

    const [user,setUser] = useState(
        ()=>{
        try { const stored = localStorage.getItem("user");
            return stored?JSON.parse(stored):null;
        } catch (error) {
            return error
        }
        }   
    )

    //lOG OUT FUNCTION CLEARS DATA FROM LOCAL STORAGE AND TAKE BACK TO LOGIN PAGE
    const Logout = useCallback(()=>{
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
        localStorage.removeItem("refresh")

        setToken("")
        setUser(null)
        navigate("/login")
    }, [navigate])

    //check if token is expired run anytime the token changes
    useEffect(()=>{
        try {
            if(!token) return
            //decode the access token which was stored in the local storage which came from backend
            const decode = jwtDecode(token)

            const isExpired = decode.exp*1000<Date.now()

            if (isExpired) {
                Logout()
            }

        } catch(error) {
            Logout()
        }
    },[token,Logout])

    return (
        <AuthContext.Provider
            value = {{
                token,
                setToken,
                user,
                setUser,
                Logout
            }}>
            {children}
        </AuthContext.Provider>
    )
}