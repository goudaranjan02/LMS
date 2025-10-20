import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const connectDB= async()=>{
  try {
     await mongoose.connect(process.env.MONGODB_URL)
     console.log("db is connected");
     
  } catch (error) {
    console.log("db is not connected");
     
  }
}

export default connectDB;
