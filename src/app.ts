import express from "express";
import dotenv from "dotenv";
import userRouter from "./modules/user/router";
import errorHandler from "./utils/ErrorHandler";

const app = express();
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/user", userRouter);
app.use(errorHandler)

export default app;
