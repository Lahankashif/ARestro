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
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredRestaurants = restaurants.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    categories.find(cat => cat.id === item.id)?.title.toLowerCase().includes(searchQuery.toLowerCase()) // Fallback for category search
  );

  return (
    <View style={styles.hcontainer}>
      {/* Header */}
      <View style={styles.hheader}>
        <Text style={styles.headerText}>Find your flavor</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
          <Feather name="shopping-bag" size={22} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Feather name="search" size={18} color="#888" />
        <TextInput
          placeholder="What are you craving?"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <View style={styles.categories}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryItem}
              onPress={() => setSearchQuery(cat.title)}
            >
              <Image source={cat.image} style={{ width: 50, height: 50 }} />
              <Text>{cat.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Restaurant List */}
        {filteredRestaurants.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => navigation.navigate("Customize")}
          >
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardFee}>{item.fee}</Text>
            <Text style={styles.cardRating}>⭐ {item.rating}</Text>
          </TouchableOpacity>
        ))}
        {filteredRestaurants.length === 0 && (
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
            No results found for "{searchQuery}"
          </Text>
        )}
      </ScrollView>

    </View>
  );
};

export default HomeScreen;
