import asyncHandler from "@/utils/asyncHandler";
import { Request, Response } from "express";
import userServices from "../services";

const listUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const {page} = {...req.body,...req.query,...req.params}
    const data = await userServices.list(page)
   return res.status(200).json(data)
  },
);

export default listUserController
