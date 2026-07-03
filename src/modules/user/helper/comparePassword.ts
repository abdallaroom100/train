

import bcrypt from "bcryptjs";
 
   function copmarePassword(hashed:string,password: string) {
    const copmaredPassword = bcrypt.compareSync(password,hashed);
    return copmaredPassword;
  }

  export default copmarePassword