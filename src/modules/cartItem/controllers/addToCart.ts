import cartRepository from "@/modules/cart/repository";
import productRepository from "@/modules/product/repository";
import asyncHandler from "@/utils/asyncHandler";
import { ErrorHandler } from "@/utils/ErrorHandler";
import { NextFunction, Request, Response } from "express";
import CartItem from "../model";
import cartServices from "@/modules/cart/services";
import mongoose from "mongoose";
import Cart from "@/modules/cart/model";
const addToCartController = asyncHandler(
  async (req: Request, res: Response,next:NextFunction) => {
    const cart = req.cart;
    const product = req.product;
    const session = await mongoose.startSession();
 
    session.startTransaction();

    try {
      /**
       * if the user tried to add a product exists in the cart ->  increase quantity by ( 1 )  otherwise create a new cartItem with the product
       */
      let cartItem = await CartItem.findOneAndUpdate(
        { cartId: cart._id, product: product._id },
        {
          $inc: { quantity: 1 },
        },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
          session,
        },
      );
      
      await Cart.findByIdAndUpdate(
        cart._id,
        {
          $addToSet: { items: cartItem._id },
        },
        { new: true, session },
      );
     await session.commitTransaction();
      return res.status(201).json(await cartServices.getCart(req));
    } catch (error) {
      await session.abortTransaction()
      next(error)
    } finally {
     await session.endSession()
    }
  },
);

addToCartController.validation = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { product: productId } = req.body;

    const productItem = await productRepository.findById(productId);
    if (!productItem) throw new ErrorHandler("product not found", 404);
    if ((productItem.stock ==  0)) throw new ErrorHandler("out of stock", 409);

    req.product = productItem;

    const cart = await cartRepository.findBy("userId", req.userId);
    if (!cart) throw new ErrorHandler("cart not found");
    req.cart = cart;
    next();
  } catch (error) {
    next(error);
  }
};

export default addToCartController;
