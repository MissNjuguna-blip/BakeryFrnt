// import React from 'react'

import { useContext } from "react"
import { AuthContext } from "./AuthContext"
import { Navigate } from "react-router-dom"


const ProtectedRoute = ({children, allowedRoles}) => {
    console.log("protectedroute")
    const {user} = useContext(AuthContext)
    console.log(user)    

    if (!user) {
        return <Navigate to={"/login"}/>
    }
    //role check 
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={"/not-authorised"}/>
    }
    
    
  return children
}

export default ProtectedRoute