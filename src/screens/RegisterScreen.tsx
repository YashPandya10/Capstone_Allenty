import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { AuthService } from "../utils/AuthService";
import { User } from "../types/User";

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const onRegister = () => {
    if (!fullName || !email || !password || !confirm) {
      alert("All fields are required");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    const user = new User(fullName, email, password);
    const result = AuthService.Register(user);

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert("Account created!");
    navigation.navigate("Login");
  };

  return (
    <View style={{ padding: 25 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>
        Create Account
      </Text>

      <Text>Full Name</Text>
      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Akshay Kumar"
        style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 8 }}
      />

      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="your.email@company.com"
        style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 8 }}
      />

      <Text>Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="At least 8 characters"
        secureTextEntry
        style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 8 }}
      />

      <Text>Confirm Password</Text>
      <TextInput
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
        placeholder="Re-enter your password"
        style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 8 }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#2A68FD",
          padding: 14,
          borderRadius: 10,
          alignItems: "center"
        }}
        onPress={onRegister}
      >
        <Text style={{ color: "white", fontSize: 18 }}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={{ marginTop: 20, color: "#2A68FD" }}>
          Already have an account? Sign In
        </Text>
      </TouchableOpacity>
    </View>
  );
}
