import { UserType } from "../model";
import userRepository from "../repository";
import hashPassword from "../helper/hashPassword";
import { ErrorHandler } from "@/utils/ErrorHandler";
import copmarePassword from "../helper/comparePassword";

class UserServices {
  async create(data: Partial<UserType>) {
    data.password = hashPassword(data.password!);
   return await userRepository.create(data);
  }

  async update(id: string, data: Partial<UserType>) {
    data.password = hashPassword(data.password!) ;
    await userRepository.update(id, data);
  }
  
  async delete(id: string) {
    await userRepository.delete(id);
  }

  async list(page?:number) {
    return await userRepository.list(page)
  }
  async login(email:string,password:string){
   const user = await userRepository.findBy("email",email)
   if(!user)
    throw new ErrorHandler("not found",401)
  
   const comparedPassword = copmarePassword(user.password, password)
   if(!comparedPassword)
    throw new ErrorHandler("invalid credentials",400)

   return user
  }

  
}

const userServices = new UserServices()
export default  userServices