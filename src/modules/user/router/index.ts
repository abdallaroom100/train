import  {Router} from "express"
import RegisterUserController from "../controllers/register"
import validationHandler from "@/utils/validationHandler"
import registerUserValidation from "../validation/registerSchema"
import { loginUserController } from "../controllers/login"
import loginUserSchema from "../validation/loginSchema"
import listUserController from "../controllers/list"

const userRouter = Router()
   
userRouter.post("/register",validationHandler(registerUserValidation),RegisterUserController)
userRouter.post("/login",validationHandler(loginUserSchema),loginUserController)
userRouter.get("/",listUserController)
export default userRouter