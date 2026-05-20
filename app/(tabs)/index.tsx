import Button from "@/components/Button";
import ImageViewer from "@/components/ImageViewer";
import * as ImagePicker from "expo-image-picker";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const PlaceholderImage = require("@/assets/adaptive-icon.png"); // Certifique-se de ter uma imagem de placeholder em assets

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }else {
      alert("You did not select any image.");
    }

};
  return (
    <View style={styles.container}>
      <View style = {styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} selectedImage = {selectedImage} />
      </View>
      
      {/* Cabeçalho do App */}
      <View style={styles.header}>
        <Text style={styles.title}>Prime Fofo 🎬</Text>
        <Text style={styles.subtitle}>O seu hub de entretenimento e organização</Text>
      </View>

      {/* Menu de Navegação */}
      <View style={styles.menu}>
        {/* Link para a Galeria que criamos */}
        <Link href="/gallery" style={styles.linkButton}>
          🍿 Explorar Catálogo Prime
        </Link>
      </View>
      <View style={styles.footerContainer}>
          {/* Vincule a função pickImage ao evento onPress */}
          <Button theme="primary" label="Choose a photo" onPress={pickImage} />
          
          {/* Vincule uma função para limpar o estado selectedImage */}
          <Button label="Clear Image" onPress={() => setSelectedImage(undefined)} />
      </View>
    </View>
  );  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e', // Mantendo o tema escuro do projeto
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  imageContainer: {
    flex: 1,
  },
  image: {
    width: 320,
    height: 440,
    borderRadius: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50, // Dá um respiro legal entre o título e os botões
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#00a8e1', // Azul clássico do Amazon Prime para dar a temática
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
  },
  menu: {
    width: '100%',
    gap: 15, // Espaçamento automático entre os botões
  },
  linkButton: {
    backgroundColor: '#00a8e1', // Fundo azul
    color: '#ffffff', // Texto branco
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    overflow: 'hidden', // Necessário no iOS para que o borderRadius funcione no <Link>
    elevation: 3, // Sombra no Android
  },
  linkButtonSecondary: {
    backgroundColor: '#333333', // Fundo cinza para dar menos destaque que os botões principais
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
  footerContainer: {
    flex: 1/3,
    alignItems: 'center',
  },
});