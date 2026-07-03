import getEnv from "@/utils/getEnv.ts";
import mongoose from "mongoose";


const connectDB = async ()=>{
    console.log(getEnv("MONGO_URI",""))
 await mongoose.connect(getEnv("MONGO_URI","") as string).then(()=>{
    console.log("db connected successfully")
 })
}

export default connectDB