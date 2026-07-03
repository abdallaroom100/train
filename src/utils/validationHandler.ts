import { NextFunction, Request, Response } from "express";
import z, {  ZodObject } from "zod";

const validationHandler = (schema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.issues.map((err) => ({ message: err.message }));

        return res.status(400).json(errors);
      }
      next(error);
    }
  };
};

export default validationHandler;
