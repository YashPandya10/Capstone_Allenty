// utils/CategoryStorage.ts - CREATE NEW
import AsyncStorage from '@react-native-async-storage/async-storage';

const CATEGORIES_KEY = '@inventory_categories';

// Default categories if storage is empty
const DEFAULT_CATEGORIES = [
  "Tools",
  "Electronics",
  "Office Furniture",
  "Hardware",
  "Stationery",
  "Safety Equipment",
  "Cleaning Supplies",
  "Packaging"
];

export class CategoryStorage {
  // Get all categories from storage
  static async getAllCategories(): Promise<string[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(CATEGORIES_KEY);

      if (jsonValue != null) {
        return JSON.parse(jsonValue);
      }

      // If no data in storage, save default categories
      await this.saveAllCategories(DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;

    } catch (error) {
      console.error('Error reading categories:', error);
      return DEFAULT_CATEGORIES;
    }
  }

  // Save all categories to storage
  static async saveAllCategories(categories: string[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(categories);
      await AsyncStorage.setItem(CATEGORIES_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving categories:', error);
    }
  }

  // Add a single category
  static async addCategory(category: string): Promise<boolean> {
    try {
      const categories = await this.getAllCategories();

      // Check for duplicates (case-insensitive)
      const exists = categories.some(
        cat => cat.toLowerCase() === category.toLowerCase()
      );

      if (exists) {
        return false; // Duplicate category
      }

      categories.push(category.trim());
      await this.saveAllCategories(categories);
      return true;

    } catch (error) {
      console.error('Error adding category:', error);
      return false;
    }
  }

  // Delete a category
  static async deleteCategory(categoryToDelete: string): Promise<boolean> {
    try {
      const categories = await this.getAllCategories();
      const filteredCategories = categories.filter(
        cat => cat !== categoryToDelete
      );

      await this.saveAllCategories(filteredCategories);
      return true;

    } catch (error) {
      console.error('Error deleting category:', error);
      return false;
    }
  }

  // Check if category exists
  static async categoryExists(category: string): Promise<boolean> {
    const categories = await this.getAllCategories();
    return categories.includes(category);
  }
}