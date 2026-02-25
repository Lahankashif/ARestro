import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Switch, TextInput, Alert } from 'react-native';
import { styles } from "../utils/stylesheet"
import AsyncStorage from "@react-native-async-storage/async-storage";
import Feather from 'react-native-vector-icons/Feather';



const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in both fields");
      return;
    }

    try {
      const storedUser = await AsyncStorage.getItem("userData");
      console.log(storedUser);

      if (!storedUser) {
        Alert.alert("Error", "No account found. Please sign up first.");
        return;
      }

      const user = JSON.parse(storedUser);

      if (user.email === email && user.password === password) {
        Alert.alert("Success", "Login successful!");

        if (rememberMe) {
          await AsyncStorage.setItem("loggedInUser", JSON.stringify(user));
        }

        navigation.navigate("Home");
      } else {
        Alert.alert("Error", "Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong");
    }
  };











  const handleForgetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Enter your registered email");
      return;
    }

    try {
      const storedUser = await AsyncStorage.getItem("userData");
      if (!storedUser) {
        Alert.alert("Error", "No account found. Please sign up first.");
        return;
      }

      const user = JSON.parse(storedUser);

      if (user.email === email) {
        Alert.alert(
          "Info",
          "You are a registered user. Logging in...",
          [
            {
              text: "OK",
              onPress: async () => {
                // Optional: set password in login field
                setPassword(user.password);

                // Optional: remember me
                if (rememberMe) {
                  await AsyncStorage.setItem("loggedInUser", JSON.stringify(user));
                }

                navigation.navigate("Home");
              },
            },
          ],
          { cancelable: false }
        );
      } else {
        Alert.alert("Error", "Email not found");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Something went wrong");
    }
  };

































  return (
    <View style={styles.container}>
      <Image
        source={require("../images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Log In</Text>

      <Text style={styles.inputLabel}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="example@gmail.com"
        value={email}
        onChangeText={setEmail}
      />


      <Text style={styles.inputLabel}>Password</Text>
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


      <View style={styles.rowBetween}>
        <View style={styles.rememberRow}>
          <Switch value={rememberMe} onValueChange={setRememberMe} />
          <Text style={styles.rememberText}>Remember Me</Text>
        </View>

        <TouchableOpacity onPress={handleForgetPassword}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}
        >Login</Text>
      </TouchableOpacity>


      <View style={styles.dividerRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with</Text>
        <View style={styles.dividerLine} />
      </View>


      <TouchableOpacity style={styles.googleButton}>
        <Image
          source={require("../images/google.webp")}
          style={styles.googleIcon}
        />
        <Text style={styles.googleText}>Login with Google</Text>
      </TouchableOpacity>


      <View style={styles.signUpRow}>
        <Text>Don't have an account? </Text>
        <TouchableOpacity>
          <Text style={styles.signUpLink} onPress={() => navigation.navigate("SignUp")}
          >Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};
export default LoginScreen