
import {Router} from "express"
import { createProductController } from "../controllers/createProduct"
import { listProductsController } from "../controllers/listProducts"
import validationHandler from "@/utils/validationHandler"
import { createProductSchema } from "../validation/createProduct"


const productRouter = Router()

productRouter.post("/",validationHandler(createProductSchema),createProductController)
productRouter.get("/",listProductsController)

export default productRouter