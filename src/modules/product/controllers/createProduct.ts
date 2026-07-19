import asyncHandler from "@/utils/asyncHandler";
import { NextFunction, Request, Response } from "express";
import productRepository from "../repository";

export const createProductController = asyncHandler(
  async (req: Request, res: Response) => {
    const product = await productRepository.create(req.body);
    return res.status(200).json(product);
  },
);
