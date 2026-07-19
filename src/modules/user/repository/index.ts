import BaseRepository from "@/abstracts/respository";
import  User, { UserType } from "../model";



class UserRepository extends BaseRepository<UserType>  {
   protected defaultLimit: number = 5
}

const userRepository = new UserRepository(User)
export default userRepository


