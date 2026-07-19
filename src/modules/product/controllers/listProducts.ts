import asyncHandler from "@/utils/asyncHandler";
import { Request, Response } from "express";
import productRepository from "../repository";

export const listProductsController = asyncHandler(
  async (req: Request, res: Response) => {
    const product = await  productRepository.list()
    return res.status(200).json(product)
  },
);


