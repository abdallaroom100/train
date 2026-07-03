import getEnv from "@/utils/getEnv";
import bcrypt from "bcryptjs";
 
   function hashPassword(password: string) {
    const hashedPassword = bcrypt.hashSync(
      password,
      Number(getEnv("SALT", 10)) ,
    );
    return hashedPassword;
  }

  export default hashPassword