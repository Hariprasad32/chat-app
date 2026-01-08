import jwt from 'jsonwebtoken';


const generateToken = (userId:string) => {

    const secret = process.env.JWT_SECRET;
        
        if(!secret) {
            throw new Error("jwt secret is not defined");
        }


      return jwt.sign({id:userId},secret,{expiresIn:"30d"})
   
}

export default generateToken