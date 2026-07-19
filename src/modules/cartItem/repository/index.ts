import BaseRepository from "@/abstracts/respository";
import CartItem, { CartItemType } from "../model";

class CartItemRepository extends BaseRepository<CartItemType> {}

const cartItemRepository = new CartItemRepository(CartItem);
