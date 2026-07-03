import getEnv from "@/utils/getEnv";
import jwt from "jsonwebtoken";

const generateToken = (id: string) => {
  return jwt.sign({ id }, getEnv("JWT_SECRET", "jwt") as string);
};


export default generateToken