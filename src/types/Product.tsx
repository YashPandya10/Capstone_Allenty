export class Product {
  Id: string;
  Name: string;
  Category: string;
  Location: string;
  StockQuantity: number;
  MinimumStock: number;

  constructor(
    id: string,
    name: string,
    category: string,
    location: string,
    stockQuantity: number,
    minStock: number
  ) {
    this.Id = id;
    this.Name = name;
    this.Category = category;
    this.Location = location;
    this.StockQuantity = stockQuantity;
    this.MinimumStock = minStock;
  }

  // UML method signature
  AddStock(amount: number): void {
    this.StockQuantity += amount;
  }

  // UML method signature
  RemoveStock(amount: number): void {
    this.StockQuantity -= amount;
    if (this.StockQuantity < 0) this.StockQuantity = 0;
  }
}
