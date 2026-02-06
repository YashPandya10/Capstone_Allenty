import { Product } from "../types/Product";

export const mockProducts: Product[] = [
  new Product(
    "PJ004",
    "Pallet Jack",
    "Tools",
    "Warehouse C - Zone 1",
    12,
    10
  ),
  new Product(
    "WBS002",
    "Wireless Barcode Scanner",
    "Electronics",
    "Warehouse B - Shelf 03",
    8,
    15
  ),
  new Product(
      "CC002",
      "Computer Chair",
      "Office Furniture",
      "Warehouse A - Shelf 06",
      10,
      20
    )
];
