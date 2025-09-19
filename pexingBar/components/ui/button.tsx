import React from "react";
import { StyleProp, Text, TouchableOpacity, ViewStyle, TextStyle } from "react-native";

interface ButtonPros {
    text: string;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    onMouseEnter?: () => void;
}

export default function Button({ text, style, textStyle }: ButtonPros) {
    return (
        <TouchableOpacity style={style}>
            <Text style={textStyle} >{text}</Text>
        </TouchableOpacity>
    );
}