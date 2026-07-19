import mongoose from "mongoose";
import { InferSchemaType } from "mongoose";
const Schema = mongoose.Schema;

export const productSchema = new Schema(
  {
    name: String,
    price: Number,
    stock: {
      type:Number,
      default:0
    },
    category: [String],
    image: Array,
  },
  {
    timestamps: true,
  }, 
);

const Product = mongoose.model("Product", productSchema);
export type ProductType = InferSchemaType<typeof productSchema>;
export default Product;
