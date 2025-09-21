import React from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import ProfileCard from "../components/ProfileCard.js";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const navigation = useNavigation();

  const irAlInicio = () => {
    navigation.navigate("Home");
  };

  return (
    <View style={styles.container}>
      <ProfileCard
        name={"Fernando Javier Ortíz Ponce"}
        age={"19"}
        photo={require("../assets/foto.png")}
      />

      <TouchableOpacity style={styles.button} onPress={irAlInicio}>
        <Text style={styles.buttonText}>Regresar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#1E90FF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ProfileScreen;