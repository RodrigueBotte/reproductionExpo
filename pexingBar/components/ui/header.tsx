import React from "react";
import {
  ImageBackground,
  ImageSourcePropType,
  Text,
  View,
} from "react-native";
import Button from "./button";
import {styles} from '../style/header.styles';

interface HeaderProps {
  bgImage: ImageSourcePropType;
}

export default function Header({ bgImage }: HeaderProps) {
  return (
    <ImageBackground source={bgImage} resizeMode="cover" style={styles.bg}>
      <View style={styles.overlay}>
        <Text style={styles.subtitle}>
          BAR DÉDIÉ AUX <Text style={styles.highlightBlue}>JEUX VIDÉO</Text>,{" "}
          {"\n"}À LA <Text style={styles.highlightBlue}>RÉALITÉ VIRTUELLE</Text>{" "}
          ET AUX{"\n"}
          <Text style={styles.highlightPurple}>JEUX DE SOCIÉTÉ</Text>.
        </Text>

        <Text style={[styles.title, styles.red]}>JOUEZ</Text>
        <Text style={styles.title}>MANGEZ</Text>
        <Text style={styles.title}>PARTAGEZ</Text>

        <View style={styles.buttons}>
          <Button
            text="RÉSERVER"
            style={styles.reservation}
            textStyle={styles.buttonText}
          />
          <Button
            text="+ D'INFOS"
            style={styles.info}
            textStyle={styles.buttonText}
          />
        </View>
      </View>
    </ImageBackground>
  );
}


