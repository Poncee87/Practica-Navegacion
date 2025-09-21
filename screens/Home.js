import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
  const navigation = useNavigation();

  const irAlPerfil = () => {
    navigation.navigate("Profile");
  };

  return (
    <View style={styles.container}>
      <View style={styles.moduleBox}>
        <Text style={styles.moduleTitle}>Navegación en react native</Text>
        <Text style={styles.moduleDescription}>
          Actividad de investigación de navegación en react native
        </Text>

        <TouchableOpacity style={styles.button} onPress={irAlPerfil}>
          <Text style={styles.buttonText}>Ver mi perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  moduleBox: {
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    maxWidth: 340,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  moduleTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E3D59",
    marginBottom: 12,
    textAlign: "center",
  },
  moduleDescription: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#FF6B6B",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HomeScreen;