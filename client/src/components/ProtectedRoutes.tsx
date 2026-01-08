import { ReactNode, useContext } from "react";
import { AuthContext, useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import Login from "../pages/Login";



interface Props {
    children:ReactNode
}


export const ProtectedRoutes = ({children}:Props)=> {

    const {user,loading} = useAuth()


    if(loading) return null

    if(!user) return <Navigate to={'/login'} replace/>

    return <>{children}</>
}