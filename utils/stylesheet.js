import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 5,
  },
  inputLabel: {
    width: "90%",
    fontSize: 14,
    color: "#444",
    fontWeight: "600",
    marginBottom: 5,
    marginTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 40,
  },
  loginButton: {
    backgroundColor: "#009944",
    width: "80%",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  signUpButton: {
    borderWidth: 1,
    borderColor: "#009944",
    width: "80%",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  signUpText: {
    color: "#009944",
    fontSize: 16,
    fontWeight: "bold",
  },


  //---------------LOGIN
  rowBetween: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rememberText: {
    marginLeft: 5,
    color: "#555",
  },
  forgotText: {
    color: "#E86969",
    fontWeight: "600",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#000000ff",
  },
  dividerText: {
    marginHorizontal: 10,
    color: "#555",
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    width: "90%",
    marginBottom: 20,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleText: {
    fontSize: 16,
    fontWeight: "500",
  },
  signUpRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  signUpLink: {
    color: "#009944",
    fontWeight: "600",
  },




  // --------------------SIGNUP

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    width: "90%",
    marginBottom: 10,
    paddingRight: 10,
  },
  passwordInput: {
    flex: 1,
    padding: 12,
  },
  eyeButton: {
    padding: 5,
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },




  //-----------Customizing page


  pcontainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 50,
    paddingBottom: 10,
  },

  closeBtn: {
    fontSize: 28,
    marginRight: 15,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  pizzaImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
    marginVertical: 15,
    borderRadius: 10,
  },

  pizzaTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  subTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
  },

  toppingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  toppingName: {
    fontSize: 16,
    fontWeight: "500",
  },

  toppingPrice: {
    fontSize: 14,
    color: "gray",
  },

  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  counterBtn: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },

  counterText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  counterValue: {
    fontSize: 16,
    marginHorizontal: 10,
    fontWeight: "600",
  },

  orderBtn: {
    backgroundColor: "#ff6600",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 20,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },

  orderBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },










  // --------Home 
  hcontainer: {
    flex: 1,
    backgroundColor: "#fff",
  },

  hheader: {
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    marginHorizontal: 15,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },
  categories: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  categoryItem: {
    alignItems: "center",
  },
  card: {
    marginBottom: 15,
    marginHorizontal: 15,
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
    resizeMode: "cover",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardFee: {
    color: "gray",
    fontSize: 13,
  },
  cardRating: {
    color: "gray",
    fontSize: 13,
  },

});
