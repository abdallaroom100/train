import express from "express";
import dotenv from "dotenv";
import userRouter from "./modules/user/router";
import errorHandler from "./utils/ErrorHandler";
import productRouter from "./modules/product/router";
import cartRouter from "./modules/cart/router";
import cartItemRouter from "./modules/cartItem/router";

export const app = express();
dotenv.config();
app.use(express.urlencoded({ extended: true })); 
app.use(express.json())
app.use("/users", userRouter);
app.use("/carts",cartRouter)
app.use("/cartItems",cartItemRouter)
app.use("/products",productRouter)
app.use(errorHandler)
export default app;