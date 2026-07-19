import BaseRepository from "@/abstracts/respository";
import Cart, { CartType } from "../model";

class CartRepository extends BaseRepository<CartType> {}

const cartRepository = new CartRepository(Cart);
export default cartRepository