import authUser from "@/modules/user/middleware/authUser";
import { Router } from "express";
import { createCartItemSchema } from "../validation/createCartItem";
import validationHandler from "@/utils/validationHandler";
import { cartItemSchema } from "../model";
import addToCartController from "../controllers/addToCart";

const cartItemRouter = Router();

cartItemRouter.post(
  "/",
  authUser,
  validationHandler(createCartItemSchema),
  addToCartController.validation,
  addToCartController,
);
export default cartItemRouter;
