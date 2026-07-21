import { cartItemSchema } from "@/modules/cartItem/model";
import mongoose, { InferSchemaType } from "mongoose";

const Schema = mongoose.Schema;

const cartSchema = new Schema(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      unique: true,
      required:true
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
    items: {
      type: [
        {
          type: mongoose.Types.ObjectId,
          ref: "CartItem",
          unique: true,
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Cart = mongoose.model("Cart", cartSchema);
export type CartType = InferSchemaType<typeof cartSchema>;
export default Cart;
