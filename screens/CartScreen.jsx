import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { styles } from "../utils/stylesheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Feather from "react-native-vector-icons/Feather";

const CartScreen = ({ navigation }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            loadCart();
        });
        return unsubscribe;
    }, [navigation]);

    const loadCart = async () => {
        try {
            const storedCart = await AsyncStorage.getItem("cart");
            if (storedCart) {
                setCartItems(JSON.parse(storedCart));
            }
        } catch (error) {
            console.error("Failed to load cart", error);
        }
    };

    const saveCart = async (newCart) => {
        try {
            await AsyncStorage.setItem("cart", JSON.stringify(newCart));
            setCartItems(newCart);
        } catch (error) {
            console.error("Failed to save cart", error);
        }
    };

    const removeItem = (id) => {
        const newCart = cartItems.filter(item => item.id !== id);
        saveCart(newCart);
    };

    const updateQuantity = (id, delta) => {
        const newCart = cartItems.map(item => {
            if (item.id === id) {
                const newQty = Math.max(0, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }).filter(item => item.quantity > 0);
        saveCart(newCart);
    };

    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <View style={styles.pcontainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Cart</Text>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {cartItems.length === 0 ? (
                    <View style={{ alignItems: "center", marginTop: 50 }}>
                        <Feather name="shopping-cart" size={50} color="#ccc" />
                        <Text style={{ marginTop: 10, color: "#888" }}>Your cart is empty</Text>
                    </View>
                ) : (
                    cartItems.map((item) => (
                        <View key={item.id} style={styles.toppingRow}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.toppingName}>{item.name}</Text>
                                <Text style={styles.toppingPrice}>Rs {item.price} x {item.quantity}</Text>
                            </View>

                            <View style={styles.counterContainer}>
                                <TouchableOpacity
                                    style={styles.counterBtn}
                                    onPress={() => updateQuantity(item.id, -1)}
                                >
                                    <Text style={styles.counterText}>-</Text>
                                </TouchableOpacity>
                                <Text style={styles.counterValue}>{item.quantity}</Text>
                                <TouchableOpacity
                                    style={styles.counterBtn}
                                    onPress={() => updateQuantity(item.id, 1)}
                                >
                                    <Text style={styles.counterText}>+</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => removeItem(item.id)}
                                    style={{ marginLeft: 15 }}
                                >
                                    <Feather name="trash-2" size={20} color="red" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>

            {cartItems.length > 0 && (
                <View style={styles.orderBtn}>
                    <Text style={styles.orderBtnText}>Checkout - Rs {totalAmount}</Text>
                </View>
            )}
        </View>
    );
};

export default CartScreen;
