import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import { ProductService } from "../utils/ProductService";
import { mockProducts } from "../utils/mockData";

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;

  const [quantity, setQuantity] = useState("");
  const [updatedStock, setUpdatedStock] = useState(product.StockQuantity);

  // Add / Remove stock
  const onUpdate = (type: "ADD" | "REMOVE") => {
    const amt = parseInt(quantity);

    if (!amt || amt <= 0) {
      Alert.alert("Error", "Enter a valid quantity");
      return;
    }

    const updated = ProductService.UpdateStock(product, amt, type);
    setUpdatedStock(updated.StockQuantity);
  };

  // Delete product completely
  const deleteProduct = () => {
    const index = mockProducts.findIndex(p => p.Id === product.Id);

    if (index === -1) {
      Alert.alert("Error", "Product not found");
      return;
    }

    mockProducts.splice(index, 1);
    Alert.alert("Success", "Product deleted successfully");
    navigation.goBack();
  };

  // colour condition for stock text
  const stockColor =
    updatedStock < product.MinimumStock ? "red" : "green";

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>
        {product.Name}
      </Text>

      <Text style={{ marginTop: 10 }}>
        Category: {product.Category}
      </Text>

      <Text>Location: {product.Location}</Text>

      {/* Stock with dynamic red/green color */}
      <Text
        style={{
          marginTop: 10,
          fontSize: 18,
          fontWeight: "600",
          color: stockColor
        }}
      >
        Stock: {updatedStock} units (Min: {product.MinimumStock})
      </Text>

      <TextInput
        placeholder="Enter quantity"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 15,
          borderRadius: 8
        }}
      />

      {/* Add Stock */}
      <TouchableOpacity
        style={{
          backgroundColor: "green",
          padding: 12,
          borderRadius: 10,
          marginBottom: 10
        }}
        onPress={() => onUpdate("ADD")}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Add Stock
        </Text>
      </TouchableOpacity>

      {/* Remove Stock */}
      <TouchableOpacity
        style={{
          backgroundColor: "red",
          padding: 12,
          borderRadius: 10
        }}
        onPress={() => onUpdate("REMOVE")}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Remove Stock
        </Text>
      </TouchableOpacity>

      {/* Delete Product */}
      <TouchableOpacity
        style={{
          backgroundColor: "#1a1a1a",
          padding: 12,
          borderRadius: 10,
          marginTop: 10
        }}
        onPress={deleteProduct}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontSize: 16
          }}
        >
          Delete Product
        </Text>
      </TouchableOpacity>
    </View>
  );
}
