import asyncHandler from "@/utils/asyncHandler";
import { Request, Response } from "express";
import userServices from "../services";
import generateToken from "../helper/generateToken";


export const loginUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const {email,password } = req.body
    const user = await userServices.login(email,password)
    const token = generateToken(user._id.toString())
    return res.status(200).json({ ...user.toObject(), token })
  },
);
