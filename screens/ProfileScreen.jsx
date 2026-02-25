import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ScrollView } from "react-native";
import { styles } from "../utils/stylesheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Feather from "react-native-vector-icons/Feather";

const ProfileScreen = ({ navigation }) => {
    const [user, setUser] = useState({
        username: "",
        email: "",
        phone: "",
    });

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem("userData");
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to load user data", error);
        }
    };

    const handleSave = async () => {
        try {
            await AsyncStorage.setItem("userData", JSON.stringify(user));
            Alert.alert("Success", "Profile updated successfully!");
        } catch (error) {
            Alert.alert("Error", "Failed to update profile");
        }
    };

    const handleLogout = async () => {
        await AsyncStorage.removeItem("loggedInUser");
        navigation.replace("Login");
    };

    return (
        <ScrollView style={styles.pcontainer}>
            <View style={styles.hheader}>
                <Text style={styles.headerTitle}>My Profile</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <Feather name="log-out" size={22} color="red" />
                </TouchableOpacity>
            </View>

            <View style={{ alignItems: "center", marginVertical: 20 }}>
                <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: "#f2f2f2", justifyContent: "center", alignItems: "center" }}>
                    <Feather name="user" size={50} color="#ccc" />
                </View>
            </View>

            <View style={{ paddingHorizontal: 20 }}>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput
                    style={styles.input}
                    value={user.username}
                    onChangeText={(text) => setUser({ ...user, username: text })}
                />

                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                    style={styles.input}
                    value={user.email}
                    onChangeText={(text) => setUser({ ...user, email: text })}
                    keyboardType="email-address"
                />

                <Text style={styles.inputLabel}>Phone Number</Text>
                <TextInput
                    style={styles.input}
                    value={user.phone}
                    onChangeText={(text) => setUser({ ...user, phone: text })}
                    keyboardType="phone-pad"
                />

                <TouchableOpacity
                    style={[styles.loginButton, { width: "100%", marginTop: 30 }]}
                    onPress={handleSave}
                >
                    <Text style={styles.loginText}>Save Changes</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default ProfileScreen;
