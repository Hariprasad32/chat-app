import Chatwindow from "./components/Chatwindow"
import { ProtectedRoutes } from "./components/ProtectedRoutes"
import { AuthProvider, useAuth } from "./context/AuthContext"
import Login from "./pages/Login"
import Register from "./pages/Register"
import {BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

function App() {
  const {user,loading} = useAuth()


  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={user?<Navigate to={'/chat'} /> : <Navigate to={'/login'}/> }/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/chat" element={
      <ProtectedRoutes>
        <Chatwindow/>
      </ProtectedRoutes>
    }/>
   </Routes>
   </BrowserRouter>
  )
}

export default App
