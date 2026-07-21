import asyncHandler from "@/utils/asyncHandler";
import { Request, Response } from "express";
import Cart from "../model";

const getUserCart = asyncHandler(async (req: Request, res: Response) => {
  const cart = await Cart.findOneAndUpdate(
    {
      userId: req.userId,
    },
    {
      $setOnInsert: { userId: req.userId },
    },
    {
      upsert: true,
      setDefaultsOnInsert: true,
      new: true,
    },
  );
  return res.status(201).json(cart);
});

export default getUserCart;
