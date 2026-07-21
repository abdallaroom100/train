import Cart from "@/modules/cart/model";
import cartServices from "@/modules/cart/services";
import asyncHandler from "@/utils/asyncHandler";
import { ErrorHandler } from "@/utils/ErrorHandler";
import { NextFunction, Request, Response } from "express";
import CartItem from "../model";

const updateCartItem = asyncHandler(async (req: Request, res: Response) => {
  const validatedData = req.validated;

  await req.cartItem.updateOne(validatedData);
  return res.status(200).json(await cartServices.getCart(req));
});

updateCartItem.validation = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const cartItemId = req.params.itemId;
    const {quantity} = req.body
    const [cart, cartItem] = await Promise.all([
      Cart.findOne({ userId: req.userId }),
      CartItem.findById(cartItemId).populate<{product:{stock:number}}>("product","stock"),
    ]);
    if (!cart || !cartItem) {
      throw new ErrorHandler(
        cart ? "the item not found" : "cart not found",
        404,
      );
    }
    if (!cart.items.includes(cartItem._id)) {
      throw new ErrorHandler("this item is not exist in your Cart",404);
    }
    if (cartItem.product.stock < quantity) {
      throw new ErrorHandler(`${cartItem.product.stock} is only the available quantity for this product`,409)
    }
    req.cart = cart;
    req.cartItem = cartItem;
    next();
  } catch (error) {
    next(error);
  }
};

export default updateCartItem;
