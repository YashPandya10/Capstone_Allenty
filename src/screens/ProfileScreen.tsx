import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { AuthService } from "../utils/AuthService";

export default function ProfileScreen({ navigation }: any) {
  const user = AuthService.CurrentUser();

  if (!user) {
    return (
      <View style={styles.centered}>
        <Text>No user logged in</Text>
      </View>
    );
  }

  const onLogout = () => {
    AuthService.Logout();
    navigation.replace("Login");
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{user.FullName}</Text>
        <Text style={styles.email}>{user.Email}</Text>
      </View>

      {/* Options List */}
      <View style={styles.optionsCard}>
        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => navigation.navigate("ChangePassword")}
        >
          <Text style={styles.optionText}>Change Password</Text>
          <Text style={styles.optionArrow}>{">"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => navigation.navigate("EditProfile")}
        >
          <Text style={styles.optionText}>Edit Profile</Text>
          <Text style={styles.optionArrow}>{">"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => navigation.navigate("Orders")}
        >
          <Text style={styles.optionText}>My Orders</Text>
          <Text style={styles.optionArrow}>{">"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => navigation.navigate("Settings")}
        >
          <Text style={styles.optionText}>Settings</Text>
          <Text style={styles.optionArrow}>{">"}</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  header: {
    padding: 24,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
  },

  email: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },

  optionsCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  optionText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
  },

  optionArrow: {
    fontSize: 18,
    color: "#888",
  },

  logoutButton: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    margin: 20,
  },

  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
