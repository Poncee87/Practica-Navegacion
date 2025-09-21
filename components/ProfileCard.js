import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const ProfileCard = ({ name, age, photo }) => {
  return (
    <View style={styles.card}>
      <Image source={photo} style={styles.photo} resizeMode="cover" />

      <View style={styles.infoBox}>
        <Text style={styles.textLabel}>Nombre</Text>
        <Text style={styles.textValue}>{name}</Text>

        <Text style={styles.textLabel}>Edad</Text>
        <Text style={styles.textValue}>{age} años</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    width: 300,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 6,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 20,
    marginBottom: 15,
  },
  infoBox: {
    alignItems: "flex-start",
    width: "100%",
  },
  textLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888",
  },
  textValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 12,
  },
});

export default ProfileCard;