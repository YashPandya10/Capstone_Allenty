import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView
} from "react-native";
import { AuthService } from "../utils/AuthService";
import PasswordInput from "../components/PasswordInput";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    const result = AuthService.Login(email, password);

    if (!result.success) {
      Alert.alert("Login Failed", "Invalid email or password");
      return;
    }

    Alert.alert("Success", "Logged in successfully!");
    navigation.navigate("Dashboard");
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Login Card/Box */}
        <View style={styles.loginBox}>
          {/* Logo Header - Add your logo here */}
          <View style={styles.logoContainer}>
            {<Image
              source={require('../assets/allenty.png')}
              style={styles.logo}
              resizeMode="contain"
            />}
            <Text style={styles.tagline}>Track smarter, Stock faster.</Text>
          </View>

          {/* Login Form */}
          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="your.email@company.com"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#717182"
            />

            <Text style={styles.label}>Password</Text>
            <PasswordInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              style={styles.passwordInput}
            />

            {/* Forgot Password Link */}
            <TouchableOpacity
              style={styles.forgotPasswordLink}
              onPress={() => navigation.navigate("ForgotPassword")}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={onLogin}
            >
              <Text style={styles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerPrompt}>
              Don't have an account?
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.registerLink}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ALLENTY INVENTORY MANAGEMENT SYSTEM
            {"\n"}
            PRIYA RANA || VRAJ PATEL || KRISH TRIVEDI ||
            DEVKUMAR CHHATRALA || YASHKUMAR PANDYA
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: 'linear-gradient(180deg, rgba(30,58,138,1) 0%, rgba(59,130,246,1) 100%)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(30,58,138,1)', // Fallback solid color
  },
  loginBox: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 32,
    width: '100%',
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2A68FD',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#495565',
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#f3f3f5',
    backgroundColor: '#f3f3f5',
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    color: '#717182',
  },
  passwordInput: {
    marginBottom: 16,
  },
  forgotPasswordLink: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#2A68FD',
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: '#2A68FD',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  registerPrompt: {
    fontSize: 16,
    color: '#495565',
    marginRight: 8,
  },
  registerLink: {
    fontSize: 16,
    color: '#2A68FD',
    fontWeight: '500',
  },
  footer: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 12,
    color: 'rgba(255, 254, 254, 0.8)',
    textAlign: 'center',
    lineHeight: 18,
  },
});