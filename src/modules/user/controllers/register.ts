import asyncHandler from "@/utils/asyncHandler";
import { Response, Request, NextFunction } from "express";
import userServices from "../services";


const RegisterUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const createdUser = await userServices.create(req.body);
    return res.status(201).json(createdUser);
  },
);

export default RegisterUserController;
