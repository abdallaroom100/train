import baseRepository from "@/abstracts/respository";
import  User, { UserType } from "../model";



class UserRepository extends baseRepository<UserType>  {
   protected defaultLimit: number = 5
}

const userRepository = new UserRepository(User)
export default userRepository


