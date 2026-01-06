import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import api from '../services/api'
import "./Register.css"

const Register = () => {
    const [formData,setFromdata] = useState({
        username:"",
        email:"",
        password:""
    })

    const handleChange = (e)=> {
        setFromdata({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
const [error,setError] = useState('')
    const handleSubmit = async (e)=>{
        e.preventDefault()
        try {
            
        const res = await api.post("/auth/register",formData)
        setError(res.data.message)
        } catch (error) {
            setError(error.message)
        }
    }
return (
  <div className="register-container">
    <form className="register-form" onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <p>Join us today and get started</p>
      
      <div className="input-group">
        <label>Username</label>
        <input type="text" name="username" onChange={handleChange} />
      </div>
      
      <div className="input-group">
        <label>Email</label>
        <input type="email" name="email" onChange={handleChange} />
      </div>
      
      <div className="input-group">
        <label>Password</label>
        <input type="password" name="password" onChange={handleChange} />
      </div>
      
      <button type="submit" className="submit-btn">Create Account</button>
      
      {error && <div className="error-message">{error}</div>}
    </form>
  </div>
)
}

export default Register
