import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  bg: {
    width: "100%",
    height: 500, // ajuste selon ta maquette
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.3)", // léger voile pour la lisibilité
  },
  subtitle: {
    color: "#fff",
    textAlign: "left",
    width: 300,
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
    fontWeight: "500",
  },
  highlightBlue: {
    color: "#2EC7FF",
    fontWeight: "bold",
  },
  highlightPurple: {
    color: "#A658F5",
    fontWeight: "bold",
  },
  title: {
    fontSize: 32,
    width: 300,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "left",
    letterSpacing: 1,
  },
  red: {
    color: "#FF3B4D", // JOUEZ en rouge
  },
  buttons: {
    marginTop: 30,
    width: "100%",
    alignItems: "center",
    gap: 15,
  },
  reservation: {
    backgroundColor: "#FFF",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: "center",
  },

  info: {
    backgroundColor: "#ffffff6b",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d005d",
  },
});