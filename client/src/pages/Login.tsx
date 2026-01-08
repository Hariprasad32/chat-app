import React, { ChangeEvent, FormEvent, useState } from 'react';
import './Login.css';
import api from '../services/api';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface LoginFormData {
  email:string,
  password:string
}

const Login = () => {
 const [formData,setFromdata] = useState<LoginFormData>({email:"",password:""})

 const [error,setError] = useState<String | null>(null)

 const {login} = useAuth()
 const navigate = useNavigate()

 const handleChange = (e:ChangeEvent<HTMLInputElement>)=> {
    setFromdata({
      ...formData,
      [e.target.name] :e.target.value
    })
 }


  const handleSubmit = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    try {
       await login!(formData.email,formData.password)
      console.log("redirectiong tojf")
      navigate('/chat')
    } catch (err) {
      if(axios.isAxiosError(err)) {
        setError(err.response?.data?.message || 'Request failed')
      }else {
        setError("Something went wrong")
      }
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <p>Enter your credentials to access your account</p>
        
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            name='email'
            placeholder="you@example.com" 
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            name='password'
            placeholder="********" 
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="submit-btn">Login</button>
        {error && <div className="error-message">{error}</div>} 
        <p>don't have an account? <a href="/register">Register</a></p>
      </form>
    </div>
  );
};

export default Login;
