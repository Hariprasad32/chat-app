import mongoose from 'mongoose';


const connectDb = async()=>{
    try {
        const conn = mongoose.connect(process.env.MONGO_URI)
        console.log("db connected")
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}


export default connectDb
