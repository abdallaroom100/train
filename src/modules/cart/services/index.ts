import { Request } from "express";
import cartRepository from "../repository";
import { ErrorHandler } from "@/utils/ErrorHandler";
import Cart from "../model";

class CartServices {
  async getCart(req: Request) {
    const cart = await Cart.findOne({ userId: req.userId }).populate<{
      items: { product:{price:number}; quantity: number }[];
    }>({
      path:"items",
      populate:{
        path:"product",
        select:"price"
      }
    });
    if (!cart) throw new ErrorHandler("cart not found", 401);

    const cartTotalPrice = cart.items.reduce((total, item) => {
      console.log(total)
      return total + item.product.price * item.quantity;
    }, 0);

    return { ...cart.toObject(), totalPrice: cartTotalPrice };
  }
}

const cartServices = new CartServices();
export default cartServices;
