import baseRepository from "@/abstracts/respository";
import  User, { UserType } from "../model";



class UserRepository extends baseRepository<UserType>  {
  
}

const userRepository = new UserRepository(User)
export default userRepository


