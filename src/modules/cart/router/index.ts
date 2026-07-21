import authUser from "@/modules/user/middleware/authUser";
import { Router } from "express";
import getUserCart from "../controllers/getUserCart";

const cartRouter = Router();

cartRouter.get("/", authUser, getUserCart);
export default cartRouter;
