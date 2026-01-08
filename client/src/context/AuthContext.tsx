import { ReactNode, useContext, useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import api from "../services/api";
import axios from "axios";



interface User {
    id:string;
    username:string;
    email:string;
    status:string;
}

interface AuthContextType {
    user:User|null,
    loading:Boolean,
    logout:()=>Promise<void>,
    login?:(email:string,password:string)=>Promise<void>

}

interface AuthProviderProps {
    children:ReactNode
}
export const AuthContext = createContext<AuthContextType|undefined>(undefined)

export const AuthProvider = ({children}:AuthProviderProps)=> {
    const [user,setUser] = useState<User|null>(null)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
     const checkAuth = async ()=> {
        try {
            const res =  await api.post('/auth/me')
            console.log(res.data.user)
            setUser(res.data.user)
        } catch (error) {
            setUser(null)
        }finally {
            setLoading(false)
        }
     }

     checkAuth()
    },[])


    const login = async (email:string,password:string)=> {
        try {
            const res = await api.post('/auth/login',{email,password})
            setUser(res.data.user)
            return res.data
        } catch (error) {
            if(axios.isAxiosError(error)) {
                throw error
            }else {
                throw new Error('something went wrong')
            }
        }
    }


    const logout = async()=> {
       try {
        await api.post('/auth/logout')
        setUser(null)
       } catch (error) {
        
       }
    }


    return (
        <AuthContext.Provider value={{user,login,logout,loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=> {
    const context = useContext(AuthContext)

    if(!context) {
        throw new Error("useAuth must be inside authProvider")
    }

    return context
}