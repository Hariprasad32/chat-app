import { Request, Response } from 'express';
import User from '../models/userSchema';
import generateToken from '../utils/generateToken';

interface RegisterRequest extends Request {
    body:{
        username:string,
        email:string,
        password:string
    }
}

interface LoginRequest extends Request {
    body:{
        email:string,
        password:string
    };
    cookies:{
        accessToken?:string
    }
}



function validatePassword(password:string):boolean {
  const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
}

function validateEmail(email:string):boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email)
}

function validateUsername(username:string):boolean {
    const regex = /^[a-zA-Z0-9_]{3,20}$/
    return regex.test(username)
}

export const registerUser = async (req:RegisterRequest,res:Response) => {
    try {
        const {username,email,password} = req.body;

        if(!validatePassword(password)) {
            console.log("how does this work")
            return res.status(400).json({message:"Password must be at least 8 characters and include uppercase, lowercase, number, and symbol"})
        }

        if(!validateEmail(email)) {
            console.log("this will work")
            return res.status(400).json({message:"invalid email"})
        }

        if(!validateUsername(username)) {
            console.log("will this work")
            return res.status(400).json({message:"Username must be 3–20 characters and can only include letters, numbers, and underscores"})
        }
        console.log("creating user.....")
        const userExists = await User.findOne({email})


        if(userExists){
            console.log("request reached here 2")
            return res.status(400).json({message:"User already exists"});
        }
        console.log("creating user....");
        
        const user = await User.create({username:username,email:email,password:password})

        res.status(201).json({
            message:"User registerd successfully",
            user:{
                id:user._id,
                username:user.username,
                email:user.email,
                avatar:user.avatar
            },
            token:generateToken(user._id.toString())
        })
    } catch (error) {
        res.status(500).json({message:"Server error",error})
    }
}

export const loginUser = async (req:LoginRequest,res:Response) => {
    console.log("req reached here",req.body)
    try {
        const {email,password} = req.body;

        const user = await User.findOne({email});

        console.log("user found",user)
         
        if(!user) {
            return res.status(404).json({message:"User not found"});
        }

        const isMatch = await user.matchPassword(password)

        if(!isMatch){
            return res.status(400).json({message:"invalid password"})
        }

        user.status = "online"
        await user.save()

        const token = generateToken(user._id.toString())
        
        res.cookie("accessToken",token,{
            httpOnly:true,
            secure:false,
            sameSite:"lax",
            maxAge:15*60*1000
        })

        res.json({
            message:"Login successfull",
            user:{
                _id:user._id,
                username:user.username,
                email:user.email,
                avatar:user.avatar,
                status:user.status
            }
        })
    } catch (error) {
        res.status(500).json({message:"internal server error",error})
    }
}


export const getMe = (req:Request,res:Response)=>{
    try {
        if(req.user) {
            res.status(200).json({user:req.user})
        }
    } catch (error) {
        res.status(404).json({message:"user not found"})
    }
}