import React from "react";
import { View, Text, TextInput, Image, ScrollView } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import AntDesign from "react-native-vector-icons/AntDesign";
import { styles } from "../utils/stylesheet";

// ---------------- CATEGORIES DATA ----------------
const categories = [
  { id: "1", title: "Restaurants", image: require("../images/res.png") },
  { id: "2", title: "Grocery", image: require("../images/groc.png") },
  { id: "3", title: "Alcohol", image: require("../images/alcohol.png") },
  { id: "4", title: "Dessert", image: require("../images/dessert.png") },
];

// ---------------- RESTAURANTS DATA ----------------
const restaurants = [
  {
    id: "1",
    name: "Burger King",
    fee: "₹299 Delivery Fee · 15 - 20min",
    rating: "4.3",
    image: require("../images/burger.png"),
  },
  {
    id: "2",
    name: "Popeyes",
    fee: "₹499 Delivery Fee · 25 - 30min",
    rating: "4.6",
    image: require("../images/chicken.png"),
  },
  {
    id: "3",
    name: "Jamba Juice",
    fee: "₹299 Delivery Fee · 10 - 15min",
    rating: "4.6",
    image: require("../images/juice.png"),
  },
  {
    id: "4",
    name: "McDonald's",
    fee: "Free Delivery · 15 - 20min",
    rating: "4.2",
    image: require("../images/mcDonald.png"),
  },
  {
    id: "5",
    name: "Taco Bell",
    fee: "₹199 Delivery Fee · 25 - 30min",
    rating: "4.3",
    image: require("../images/taco.png"),
  },
];

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.hcontainer}>
      {/* Header */}
      <View style={styles.hheader}>
        <Text style={styles.headerText}>Find your flavor</Text>
        <Feather name="shopping-bag" size={22} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Feather name="search" size={18} color="#888" />
        <TextInput
          placeholder="What are you craving?"
          style={styles.searchInput}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <View style={styles.categories}>
          {categories.map((cat) => (
            <View key={cat.id} style={styles.categoryItem}>
              <Image source={cat.image} style={{ width: 50, height: 50 }} />
              <Text>{cat.title}</Text>
            </View>
          ))}
        </View>

        {/* Restaurant List */}
        {restaurants.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardFee}>{item.fee}</Text>
            <Text style={styles.cardRating}>⭐ {item.rating}</Text>
          </View>
        ))}
      </ScrollView>

    </View>
  );
};

export default HomeScreen;
