import { Image, type ImageSource } from "expo-image";
import { StyleSheet } from "react-native";

type Porps = {
    imgSource: ImageSource;
}

export default function ImageViewer({imgSource}: Porps) {
    return (
        <Image source={imgSource} style={styles.image} />
    );
}

const styles = StyleSheet.create({
    image: {
        width: 320,
        height: 440,
        borderRadius: 20,
    },
});