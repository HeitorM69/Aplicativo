import { Image, type ImageSource } from "expo-image";
import { StyleSheet } from "react-native";

type Porps = { // Dica: 'Props' está escrito como 'Porps', mas funciona normal!
    imgSource: ImageSource;
    selectedImage?: string;
}

export default function ImageViewer({imgSource, selectedImage}: Porps) {
    const imageSource = selectedImage ? { uri: selectedImage } : imgSource;
    
    // ✅ CORREÇÃO: Troque source={imgSource} por source={imageSource}
    return <Image source={imageSource} style={styles.image} />;
}

const styles = StyleSheet.create({
    image: {
        width: 320,
        height: 440,
        borderRadius: 20,
    },
});