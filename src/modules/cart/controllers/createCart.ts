import asyncHandler from "@/utils/asyncHandler";
import { Request, Response } from "express";
import cartRepository from "../repository";



 
  const  createCartController = asyncHandler(async (req:Request,res:Response)=>{

    const cart = await cartRepository.create(req.body)
    return res.status(201).json(cart)
  })

  export default createCartController