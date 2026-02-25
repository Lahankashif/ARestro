import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { styles } from "../utils/stylesheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Feather from "react-native-vector-icons/Feather";

const toppingsData = [
  { id: "1", name: "Pepperoni", price: 100 },
  { id: "2", name: "Roasted Garlic", price: 100 },
  { id: "3", name: "Mushrooms", price: 100 },
  { id: "4", name: "Banana Peppers", price: 100 },
  { id: "5", name: "Green Bell Peppers", price: 100 },
];

const CustomizeOrderScreen = ({ navigation }) => {
  const [toppings, setToppings] = useState(
    toppingsData.map(item => ({ ...item, quantity: 0 }))
  );

  const handleIncrease = (id) => {
    setToppings(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id) => {
    setToppings(prev =>
      prev.map(item =>
        item.id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleAddToCart = async () => {
    const selectedToppings = toppings.filter(t => t.quantity > 0);
    const orderItem = {
      id: "Pizza_" + Date.now(),
      name: "Classic Pepperoni Pizza",
      price: 500 + selectedToppings.reduce((sum, t) => sum + (t.price * t.quantity), 0),
      quantity: 1,
      toppings: selectedToppings
    };

    try {
      const storedCart = await AsyncStorage.getItem("cart");
      const cart = storedCart ? JSON.parse(storedCart) : [];
      cart.push(orderItem);
      await AsyncStorage.setItem("cart", JSON.stringify(cart));
      Alert.alert("Success", "Added to cart!");
      navigation.navigate("Home");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to add to cart");
    }
  };

  return (
    <View style={styles.pcontainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} style={styles.closeBtn} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Customize your order</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Image
          source={require("../images/pizza.png")}
          style={styles.pizzaImage}
        />

        <Text style={styles.pizzaTitle}>Classic Pepperoni Pizza</Text>
        <Text style={styles.subTitle}>Select your toppings</Text>

        {toppings.map((item) => (
          <View key={item.id} style={styles.toppingRow}>
            <View>
              <Text style={styles.toppingName}>{item.name}</Text>
              <Text style={styles.toppingPrice}>Rs {item.price}</Text>
            </View>

            <View style={styles.counterContainer}>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => handleDecrease(item.id)}
              >
                <Text style={styles.counterText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{item.quantity}</Text>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => handleIncrease(item.id)}
              >
                <Text style={styles.counterText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.orderBtn} onPress={handleAddToCart}>
        <Text style={styles.orderBtnText}>Add to Order</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomizeOrderScreen;
