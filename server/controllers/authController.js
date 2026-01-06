import User from '../models/userSchema.js';
import generateToken from '../utils/generateToken.js';

function validatePassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email)
}

function validateUsername(username) {
    const regex = /^[a-zA-Z0-9_]{3,20}$/
    return regex.test(username)
}

export const registerUser = async (req,res) => {
console.log("req reched")
    try {
        const {username,email,password} = req.body;
        console.log(req.body)

        if(!validatePassword(password)) {
            return res.status(400).json({message:"Password must be at least 8 characters and include uppercase, lowercase, number, and symbol"})
        }

        if(!validateEmail(email)) {
            return res.status(400).json({message:"invalid email"})
        }

        if(!validateUsername(username)) {
            return res.status(400).json({message:"Username must be 3–20 characters and can only include letters, numbers, and underscores"})
        }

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
            token:generateToken(user._id)
        })
    } catch (error) {
        res.status(500).json({message:"Server error",error})
    }
}

export const loginUser = async (req,res) => {
    try {
        const {email,password} = req.body;

        const user = await User.findOne({email});
         
        if(!user) {
            return res.status(404).json({message:"User not found"});
        }

        const isMatch = await user.matchPassword(password)

        if(!isMatch){
            return res.status(400).json({message:"invalid password"})
        }

        user.status = "online"
        await user.save()

        res.json({
            message:"Login successfull",
            user:{
                _id:user._id,
                username:user.username,
                email:user.email,
                avatar:user.avatar,
                status:user.status
            },
            token:generateToken(user._id)
        })
    } catch (error) {
        res.status(500).json({message:"internal server error",error})
    }
}