import mongoose from "mongoose";
import { InferSchemaType } from "mongoose";

const Schema = mongoose.Schema;

export const cartItemSchema = new Schema(
  {
    cartId: {
      type: mongoose.Types.ObjectId,
      ref: "Cart",
      required: true,
    },
    totalPrice: Number,
    quantity: {
      type: Number,
      required: true,
    },
    product: {
      type: mongoose.Types.ObjectId,
      ref: "Product",
    },
  },
  {
    timestamps: true,
  },
);

const CartItem = mongoose.model("CartItem", cartItemSchema);
/**
 * compound index solving -> creating 2 cart items with the same product issue
 */
cartItemSchema.index(
  {
    cartId: 1,
    product: 1,
  },
  {
    unique: true,
  },
);

export type CartItemType = InferSchemaType<typeof CartItem>;
export default CartItem;
