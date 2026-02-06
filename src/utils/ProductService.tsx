import { Product } from "../types/Product";

export class ProductService {
  static UpdateStock(
    product: Product,
    amount: number,
    type: "ADD" | "REMOVE"
  ): Product {
    if (type === "ADD") {
      product.AddStock(amount);
    } else {
      product.RemoveStock(amount);
    }

    return product;
  }
}
