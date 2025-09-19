import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
    flexDirection: "row",       // aligner horizontalement
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#2d005d",    // tu peux changer selon ta maquette
  },
  logo: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  burger: {
    width: 30,
    height: 30,
    resizeMode: "contain",
  },
})

