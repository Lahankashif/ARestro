import React, { useState } from "react";
import { styles } from "../utils/stylesheet";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert, } from "react-native";
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from "@react-native-async-storage/async-storage";


const SignUpScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async () => {
    if (!username || !email || !phone || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const userData = {
        username,
        email,
        phone,
        password,
      };

      // Save data as JSON
      await AsyncStorage.setItem("userData", JSON.stringify(userData));

      Alert.alert("Success", "Account created successfully!");

      // Clear inputs
      setUsername("");
      setEmail("");
      setPhone("");
      setPassword("");
      console.log(userData);
      // Navigate to Home or Login
      navigation.navigate("Home");
    } catch (error) {
      Alert.alert("Error", "Failed to save user data");
      console.error(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Logo */}
        <Image source={require("../images/logo.png")} style={styles.logo} />

        <Text style={styles.title}>Create an account</Text>

        <Text style={styles.inputLabel}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Your Username"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Your Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.inputLabel}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Your Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.inputLabel}>Password</Text>
        {/* Password with eye toggle */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter Your Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Feather
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color="#434343ff"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleSignUp}>
          <Text style={styles.loginText}
          >Sign Up</Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Google Signup */}
        <TouchableOpacity style={styles.googleButton}>
          <Image
            source={require("../images/google.webp")}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Sign up with Google</Text>
        </TouchableOpacity>

        <View style={styles.signUpRow}>
          <Text>Already have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signUpLink} onPress={() => navigation.navigate("Login")}
            >Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUpScreen;
