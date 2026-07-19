import BaseRepository from "@/abstracts/respository";
import Product, { ProductType } from "../model";

class ProductRepository extends BaseRepository<ProductType> {}

const productRepository = new ProductRepository(Product);
export default productRepository;
