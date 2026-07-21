import Cart from "@/modules/cart/model";
import asyncHandler from "@/utils/asyncHandler";
import { NextFunction, Request, Response } from "express";
import CartItem from "../model";
import { ErrorHandler } from "@/utils/ErrorHandler";
import mongoose from "mongoose";
import cartServices from "@/modules/cart/services";

const removeCartItem = asyncHandler(async (req: Request, res: Response) => {
    const session = await mongoose.startSession();
  try {
    const cartItem = req.cartItem;
    const cart = req.cart;
    await Cart.updateOne(
      { _id: cart._id },
      {
        $pull: { items: cartItem._id },
      },
      {
        session,
      },
    );
    
    await cartItem.deleteOne({ session })
    await session.commitTransaction()
    return res.status(200).json(await cartServices.getCart(req));
  } catch (error) {
    session.abortTransaction()
    throw error
  }
  finally {
   await session.endSession()
  }
});

removeCartItem.validation = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cartItemId = req.params.itemId;

    const [cart, cartItem] = await Promise.all([
      Cart.findOne({ userId: req.userId }),
      CartItem.findById(cartItemId),
    ]);
    if (!cart || !cartItem) {
      throw new ErrorHandler(
        cart ? "the item not found" : "cart not found",
        404,
      );
    }
    if (!cart.items.includes(cartItem._id)) {
      throw new ErrorHandler("this item is not exist in your Cart");
    }
    req.cart = cart;
    req.cartItem = cartItem;
    next();
  } catch (error) {
    next(error);
  }
};


export default removeCartItem