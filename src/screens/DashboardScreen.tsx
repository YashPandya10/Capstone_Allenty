// screens/DashboardScreen.tsx - UPDATED AND ORGANIZED
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  TextInput,
  Alert
} from "react-native";
import { mockProducts } from "../utils/mockData";
import { useCategories } from "../context/CategoriesContext";

export default function DashboardScreen({ navigation }) {
  const { categories, loading, addCategory, deleteCategory } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const sampleProduct = mockProducts[0];

  // Filter products by selected category
  const filteredProducts = selectedCategory === "All"
    ? mockProducts
    : mockProducts.filter(product => product.Category === selectedCategory);

  // Count products in each category
  const getProductCountInCategory = (categoryName: string) => {
    return mockProducts.filter(product => product.Category === categoryName).length;
  };

  // Calculate statistics based on filtered products
  const totalProducts = filteredProducts.length;
  const lowStockProducts = filteredProducts.filter(p => p.StockQuantity < p.MinimumStock).length;

  // Handle adding new category
  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      Alert.alert("Error", "Please enter a category name");
      return;
    }

    setIsAdding(true);
    const result = await addCategory(newCategoryName.trim());

    if (result.success) {
      setNewCategoryName("");
      setShowAddCategoryModal(false);
      Alert.alert("Success", `"${newCategoryName}" added successfully`);
    } else {
      Alert.alert("Error", result.message || "Failed to add category");
    }

    setIsAdding(false);
  };

  // Handle deleting category
  const handleDeleteCategory = async (categoryName: string) => {
    const productCount = getProductCountInCategory(categoryName);

    const result = await deleteCategory(categoryName, productCount);

    if (!result.success) {
      Alert.alert("Cannot Delete", result.message || "Failed to delete category");
    } else {
      // If we deleted the currently selected category, switch to "All"
      if (selectedCategory === categoryName) {
        setSelectedCategory("All");
      }
    }
  };

  // Category Button Component
  const CategoryButton = ({ category }: { category: string }) => {
    const productCount = category === "All"
      ? mockProducts.length
      : getProductCountInCategory(category);

    return (
      <TouchableOpacity
        style={[
          styles.categoryButton,
          selectedCategory === category && styles.categoryButtonActive
        ]}
        onPress={() => setSelectedCategory(category)}
      >
        <Text style={[
          styles.categoryButtonText,
          selectedCategory === category && styles.categoryButtonTextActive
        ]}>
          {category}
        </Text>
        <Text style={[
          styles.categoryCount,
          selectedCategory === category && styles.categoryCountActive
        ]}>
          {productCount}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Dashboard Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Welcome back!</Text>
        </View>

        {/* Category Filter Section */}
        <View style={styles.categorySection}>
          <View style={styles.categoryHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => setShowCategoryModal(true)}
            >
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            <CategoryButton category="All" />
            {categories.slice(0, 4).map(category => (
              <CategoryButton key={category} category={category} />
            ))}
            <TouchableOpacity
              style={styles.addCategoryButton}
              onPress={() => setShowAddCategoryModal(true)}
            >
              <Text style={styles.addCategoryButtonText}>+</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Overview Cards */}
        <View style={styles.overviewContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Total Products</Text>
            <Text style={styles.cardValue}>{totalProducts}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Low Stock</Text>
            <Text style={styles.cardValue}>{lowStockProducts}</Text>
          </View>
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Scans</Text>
          <View style={styles.scanItem}>
            <Text style={styles.scanText}>Pallet Jack - 2 units added</Text>
            <Text style={styles.scanTime}>10 min ago</Text>
          </View>
        </View>

        {/* Inventory Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === "All" ? "All Products" : `${selectedCategory} Items`}
            <Text style={styles.productCount}> ({filteredProducts.length})</Text>
          </Text>

          {filteredProducts.map((product, index) => (
            <TouchableOpacity
              key={index}
              style={styles.productItem}
              onPress={() => navigation.navigate("ProductDetails", { product })}
            >
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.Name}</Text>
                <Text style={styles.productCode}>
                  {product.Code} • {product.Category}
                </Text>
              </View>
              <View style={styles.stockInfo}>
                <Text style={[
                  styles.stockText,
                  product.StockQuantity < product.MinimumStock && styles.lowStockText
                ]}>
                  Stock: {product.StockQuantity}
                </Text>
                <Text style={styles.minStockText}>Min: {product.MinimumStock}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add Stock Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("ProductDetails", { product: sampleProduct })}
        >
          <Text style={styles.addButtonText}>View Product Details</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Dashboard")}
        >
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => alert("Scanner coming soon!")}
        >
          <Text style={styles.navText}>Scan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Inventory")}
        >
          <Text style={styles.navText}>Inventory</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Profile")}
        >
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* All Categories Modal */}
      <Modal
        visible={showCategoryModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>All Categories</Text>
              <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={["All", ...categories]}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const productCount = item === "All"
                  ? mockProducts.length
                  : getProductCountInCategory(item);

                return (
                  <View style={styles.modalCategoryItem}>
                    <TouchableOpacity
                      style={styles.modalCategoryButton}
                      onPress={() => {
                        setSelectedCategory(item);
                        setShowCategoryModal(false);
                      }}
                    >
                      <View style={styles.modalCategoryInfo}>
                        <Text style={[
                          styles.modalCategoryText,
                          selectedCategory === item && styles.modalCategoryTextActive
                        ]}>
                          {item}
                        </Text>
                        <Text style={styles.modalCategoryCount}>
                          {productCount} product(s)
                        </Text>
                      </View>
                      {selectedCategory === item && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </TouchableOpacity>

                    {item !== "All" && (
                      <TouchableOpacity
                        style={styles.deleteCategoryButton}
                        onPress={() => handleDeleteCategory(item)}
                      >
                        <Text style={styles.deleteCategoryText}>Delete</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                );
              }}
            />

            <TouchableOpacity
              style={styles.addCategoryFullButton}
              onPress={() => {
                setShowCategoryModal(false);
                setShowAddCategoryModal(true);
              }}
            >
              <Text style={styles.addCategoryFullButtonText}>+ Add New Category</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add Category Modal */}
      <Modal
        visible={showAddCategoryModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => !isAdding && setShowAddCategoryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.addModalContent}>
            <Text style={styles.addModalTitle}>Add New Category</Text>

            <TextInput
              style={styles.addCategoryInput}
              placeholder="Enter category name"
              value={newCategoryName}
              onChangeText={setNewCategoryName}
              autoFocus
              maxLength={20}
              editable={!isAdding}
            />

            <Text style={styles.addCategoryHint}>
              Maximum 20 characters
            </Text>

            <View style={styles.addModalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  if (!isAdding) {
                    setNewCategoryName("");
                    setShowAddCategoryModal(false);
                  }
                }}
                disabled={isAdding}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.addModalButton, isAdding && styles.disabledButton]}
                onPress={handleAddCategory}
                disabled={isAdding}
              >
                <Text style={styles.addModalButtonText}>
                  {isAdding ? "Adding..." : "Add Category"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  categorySection: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  viewAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#f0f5ff",
    borderRadius: 6,
  },
  viewAllText: {
    color: "#2A68FD",
    fontSize: 14,
    fontWeight: "500",
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#f5f6fa",
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#eee",
    alignItems: 'center',
    minWidth: 80,
  },
  categoryButtonActive: {
    backgroundColor: "#2A68FD",
    borderColor: "#2A68FD",
  },
  categoryButtonText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
    textAlign: 'center',
  },
  categoryButtonTextActive: {
    color: "white",
  },
  categoryCount: {
    fontSize: 10,
    color: "#666",
    marginTop: 2,
  },
  categoryCountActive: {
    color: "white",
  },
  addCategoryButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f5ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#2A68FD',
    borderStyle: 'dashed',
  },
  addCategoryButtonText: {
    fontSize: 20,
    color: '#2A68FD',
    fontWeight: 'bold',
  },
  overviewContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "48%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2A68FD",
  },
  section: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1a1a1a",
  },
  productCount: {
    fontSize: 16,
    color: "#666",
    fontWeight: "normal",
    marginLeft: 5,
  },
  scanItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  scanText: {
    fontSize: 16,
    color: "#333",
  },
  scanTime: {
    fontSize: 14,
    color: "#666",
  },
  productItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  productCode: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  stockInfo: {
    alignItems: "flex-end",
  },
  stockText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#2A68FD",
  },
  lowStockText: {
    color: "red",
  },
  minStockText: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  addButton: {
    backgroundColor: "#2A68FD",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 100,
  },
  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  closeButton: {
    fontSize: 24,
    color: "#666",
    padding: 5,
  },
  modalCategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  modalCategoryButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalCategoryInfo: {
    flex: 1,
  },
  modalCategoryText: {
    fontSize: 16,
    color: '#333',
  },
  modalCategoryTextActive: {
    color: '#2A68FD',
    fontWeight: '600',
  },
  modalCategoryCount: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  checkmark: {
    color: '#2A68FD',
    fontSize: 18,
    fontWeight: 'bold',
  },
  deleteCategoryButton: {
    backgroundColor: '#ffebee',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginLeft: 10,
  },
  deleteCategoryText: {
    color: '#d32f2f',
    fontSize: 12,
    fontWeight: '500',
  },
  // Add Category Modal
  addModalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 20,
    maxWidth: 400,
    alignSelf: 'center',
  },
  addModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1a1a1a',
    textAlign: 'center',
  },
  addCategoryInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 8,
  },
  addCategoryHint: {
    fontSize: 12,
    color: '#666',
    marginBottom: 20,
  },
  addModalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    marginRight: 10,
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  addModalButton: {
    backgroundColor: '#2A68FD',
    marginLeft: 10,
  },
  addModalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    backgroundColor: '#8bb0ff',
  },
  addCategoryFullButton: {
    backgroundColor: '#2A68FD',
    margin: 20,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  addCategoryFullButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});