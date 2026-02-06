// context/CategoriesContext.tsx - CREATE NEW
import React, { createContext, useState, useContext, useEffect } from 'react';
import { CategoryStorage } from '../utils/CategoryStorage';

type CategoriesContextType = {
  categories: string[];
  loading: boolean;
  refreshCategories: () => Promise<void>;
  addCategory: (categoryName: string) => Promise<{success: boolean, message?: string}>;
  deleteCategory: (categoryName: string, productCount: number) => Promise<{success: boolean, message?: string}>;
};

const CategoriesContext = createContext<CategoriesContextType | undefined>(undefined);

export const CategoriesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Load categories on startup
  const refreshCategories = async () => {
    setLoading(true);
    try {
      const storedCategories = await CategoryStorage.getAllCategories();
      setCategories(storedCategories);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  // Add a new category
  const addCategory = async (categoryName: string) => {
    if (!categoryName.trim()) {
      return { success: false, message: "Category name cannot be empty" };
    }

    if (categoryName.trim().length > 20) {
      return { success: false, message: "Category name is too long (max 20 characters)" };
    }

    try {
      const success = await CategoryStorage.addCategory(categoryName.trim());

      if (success) {
        await refreshCategories(); // Refresh the list
        return { success: true };
      } else {
        return { success: false, message: "Category already exists" };
      }
    } catch (error) {
      return { success: false, message: "Failed to add category" };
    }
  };

  // Delete a category
  const deleteCategory = async (categoryName: string, productCount: number) => {
    // Prevent deletion if products exist in this category
    if (productCount > 0) {
      return {
        success: false,
        message: `Cannot delete "${categoryName}" because it has ${productCount} product(s). Remove or reassign products first.`
      };
    }

    try {
      const success = await CategoryStorage.deleteCategory(categoryName);

      if (success) {
        await refreshCategories(); // Refresh the list
        return { success: true };
      } else {
        return { success: false, message: "Failed to delete category" };
      }
    } catch (error) {
      return { success: false, message: "Error deleting category" };
    }
  };

  // Load categories on component mount
  useEffect(() => {
    refreshCategories();
  }, []);

  return (
    <CategoriesContext.Provider value={{
      categories,
      loading,
      refreshCategories,
      addCategory,
      deleteCategory
    }}>
      {children}
    </CategoriesContext.Provider>
  );
};

export const useCategories = () => {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error('useCategories must be used within CategoriesProvider');
  }
  return context;
};