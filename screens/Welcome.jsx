import React from 'react';
import { View, Text , Image, TouchableOpacity, Alert } from 'react-native';
import {styles} from "../utils/stylesheet"

export const Welcome = ({ navigation }) => {
  return (
     <View style={styles.container}>
      <Image source={require("../images/logo.png")} style={styles.logo} />

      <Text style={styles.title}>ARestro</Text>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate("Login")}

      >
        <Text style={styles.loginText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signUpButton}
       onPress={() => navigation.navigate("SignUp")}

      >
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
};
