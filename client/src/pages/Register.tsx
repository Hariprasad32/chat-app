import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import api from '../services/api'
import "./Register.css"

interface RegisterFromData {
  username:string,
  email:string,
  password:string,

}

const Register  = () => {
    const [formData,setFromdata] = useState<RegisterFromData>({
        username:"",
        email:"",
        password:""
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
        setFromdata({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
const [error,setError] = useState<string>('')
    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        try {
            
        const res = await api.post("/auth/register",formData)
        console.log(res.data.message)
        setError(res.data.message)
        } catch (error) {
          console.log(error)
            if(axios.isAxiosError(error)) {
              setError(error.response?.data?.message || "Registration failed")
            }
        }
    }

    console.log(error)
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

      <p>already have an account?<a href='/login'>Login</a></p>
    </form>
  </div>
)
}

export default Register
