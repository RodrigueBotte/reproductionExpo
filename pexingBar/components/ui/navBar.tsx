import React from "react";
import { Image, ImageSourcePropType, View } from "react-native";
import { styles }from "../style/navBar.styles";

interface NavBarProps{
    logo: ImageSourcePropType;
    menuBurger: ImageSourcePropType;
}

export default function NavBar({logo, menuBurger}:NavBarProps) {
    return(
        <View style={styles.container}>
            <Image source={logo} style={styles.logo}/>
            <Image source={menuBurger} style={styles.burger} />
        </View>
    )
}