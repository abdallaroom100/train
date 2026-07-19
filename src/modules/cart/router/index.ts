import authUser from "@/modules/user/middleware/authUser";
import { Router } from "express";
import createCartController from "../controllers/createCart";



const cartRouter = Router()

cartRouter.post("/",authUser,createCartController)

export default cartRouter
