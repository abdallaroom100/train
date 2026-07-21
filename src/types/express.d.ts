import { CartType } from "@/modules/cart/model";
import { CartItemType } from "@/modules/cartItem/model";
import { ProductType } from "@/modules/product/model";
import { NextFunction, Request, Response } from "express";
import { Document } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      userId: string;
      product:Document & ProductType;
      cart: Document & CartType;
      cartItem: Document & CartItemType;
      validated:Record<string,unknown>
    }
  }
  interface Function {
    validation: (req:Request,res:Response,next:NextFunction)=>Promise<unknown>
  }
}

export {};