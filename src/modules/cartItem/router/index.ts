import authUser from "@/modules/user/middleware/authUser";
import { Router } from "express";
import { createCartItemSchema } from "../validation/createCartItem";
import validationHandler from "@/utils/validationHandler";

import addToCartController from "../controllers/addToCart";
import removeCartItem from "../controllers/removeCartItem";
import updateCartItem from "../controllers/updateCartItrem";
import updateCartItemSchema from "../validation/updateCartItem";

const cartItemRouter = Router();
cartItemRouter.use(authUser)

cartItemRouter.post(
  "/",
  validationHandler(createCartItemSchema),
  addToCartController.validation,
  addToCartController,
);
cartItemRouter.delete(
  "/:itemId",
  removeCartItem.validation,
  removeCartItem,
);

cartItemRouter.put("/:itemId",authUser,validationHandler(updateCartItemSchema))
export default cartItemRouter;
