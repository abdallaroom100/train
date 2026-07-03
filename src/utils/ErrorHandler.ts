import {  NextFunction, Request, Response } from "express"

 


 
 export class ErrorHandler extends Error {
  
    public status:number

    constructor(message:string,status?:number ){
       super(message)
       this.status = status || 500
    }
 }
//   interface ErrorHandler extends Error {
//     status:number
//   }

  const errorHandler = (err:ErrorHandler,req:Request,res:Response,next:NextFunction) =>{
 
     const  status = err?.status || 500
     const message = err.message || "internal server error"

     return res.status(status).json({
        success:false,
        message
     })
  }

  export default errorHandler