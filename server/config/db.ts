import mongoose from 'mongoose';


const connectDb = async():Promise<void>=>{
    try {
        if(!process.env.MONGO_URI) {
            throw new Error("Mongo uri not found")
        }
        const conn = mongoose.connect(process.env.MONGO_URI)
        console.log("db connected")
    } catch (error:unknown) {
        if(error instanceof Error) {
            console.log(error.message)
        }else {
            console.log("Unkown error connecting to MongoDB")
        }
        process.exit(1)
    }
}


export default connectDb
