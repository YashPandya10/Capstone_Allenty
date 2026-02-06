// screens/AddProductScreen.tsx - UPDATED AND COMPLETE
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  FlatList
} from "react-native";
import { Product } from "../types/Product";
import { mockProducts } from "../utils/mockData";
import { useCategories } from "../context/CategoriesContext";

export default function AddProductScreen({ navigation }) {
  const { categories } = useCategories();
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [stock, setStock] = useState("");
  const [minStock, setMinStock] = useState("");
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const onAddProduct = () => {
    // Validate all fields
    if (!id || !name || !category || !location || !stock || !minStock) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    // Check if ID already exists
    const existingProduct = mockProducts.find(p => p.Id === id);
    if (existingProduct) {
      Alert.alert("Error", "Product ID already exists");
      return;
    }

    // Validate stock numbers
    const stockNum = parseInt(stock);
    const minStockNum = parseInt(minStock);
    
    if (isNaN(stockNum) || stockNum < 0) {
      Alert.alert("Error", "Please enter a valid stock quantity");
      return;
    }
    
    if (isNaN(minStockNum) || minStockNum < 0) {
      Alert.alert("Error", "Please enter a valid minimum stock");
      return;
    }

    const newProduct = new Product(
      id,
      name,
      category,
      location,
      stockNum,
      minStockNum
    );

    mockProducts.push(newProduct);

    Alert.alert(
      "Success", 
      `${name} added to inventory.`,
      [
        { 
          text: "OK", 
          onPress: () => navigation.goBack() 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Add New Product</Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Product ID *</Text>
          <TextInput
            style={styles.input}
            placeholder="PJ004"
            value={id}
            onChangeText={setId}
            maxLength={20}
          />

          <Text style={styles.label}>Product Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Pallet Jack"
            value={name}
            onChangeText={setName}
            maxLength={50}
          />

          <Text style={styles.label}>Category *</Text>
          <TouchableOpacity
            style={styles.categorySelector}
            onPress={() => setShowCategoryPicker(true)}
          >
            <Text style={category ? styles.categorySelectedText : styles.categoryPlaceholder}>
              {category || "Select a category"}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="Warehouse C - Zone 1"
            value={location}
            onChangeText={setLocation}
            maxLength={50}
          />

          <Text style={styles.label}>Stock Quantity *</Text>
          <TextInput
            style={styles.input}
            placeholder="12"
            keyboardType="numeric"
            value={stock}
            onChangeText={setStock}
            maxLength={6}
          />

          <Text style={styles.label}>Minimum Stock *</Text>
          <TextInput
            style={styles.input}
            placeholder="5"
            keyboardType="numeric"
            value={minStock}
            onChangeText={setMinStock}
            maxLength={6}
          />

          <TouchableOpacity style={styles.addButton} onPress={onAddProduct}>
            <Text style={styles.addButtonText}>Add Product</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Picker Modal */}
      <Modal
        visible={showCategoryPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCategoryPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Category</Text>
              <TouchableOpacity onPress={() => setShowCategoryPicker(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            {categories.length === 0 ? (
              <View style={styles.emptyCategories}>
                <Text style={styles.emptyText}>No categories available</Text>
                <Text style={styles.emptySubtext}>
                  Add categories from the Dashboard first
                </Text>
              </View>
            ) : (
              <FlatList
                data={categories}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.modalCategoryItem}
                    onPress={() => {
                      setCategory(item);
                      setShowCategoryPicker(false);
                    }}
                  >
                    <Text style={[
                      styles.modalCategoryText,
                      category === item && styles.modalCategoryTextActive
                    ]}>
                      {item}
                    </Text>
                    {category === item && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  container: {
    padding: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1a1a1a",
  },
  formCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 12,
    marginBottom: 6,
    color: "#333",
  },
  input: {
    backgroundColor: "#f3f3f5",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#f3f3f5",
  },
  categorySelector: {
    backgroundColor: "#f3f3f5",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#f3f3f5",
  },
  categoryPlaceholder: {
    fontSize: 16,
    color: "#999",
  },
  categorySelectedText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  dropdownArrow: {
    fontSize: 12,
    color: "#666",
  },
  addButton: {
    backgroundColor: "#2A68FD",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  modalCategoryText: {
    fontSize: 16,
    color: "#333",
  },
  modalCategoryTextActive: {
    color: "#2A68FD",
    fontWeight: "600",
  },
  checkmark: {
    color: "#2A68FD",
    fontSize: 18,
    fontWeight: "bold",
  },
  emptyCategories: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
});