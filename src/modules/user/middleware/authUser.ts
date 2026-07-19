import { ErrorHandler } from "@/utils/ErrorHandler";
import getEnv from "@/utils/getEnv";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

const authUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      throw new ErrorHandler("Unauthorized", 401);
    }
    const token = authHeader?.split(" ")[1];
    if (!token) throw new ErrorHandler("unauthorized user");

    const decode =  jwt.verify(token, getEnv("JWT_SECRET", "secret") as string) as JwtPayload
        
    req.userId = decode?.id as string
    next();
  } catch (error) {
    next(error);
  }
};

export default authUser;
