import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Prime Fofo 🍿</Text>
        <Text style={styles.subtitle}>Gerenciador de Séries</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Caso tenha a tela de galeria */}
        <Link href="/gallery" style={styles.menuButton}>
          Abrir Galeria de Séries
        </Link>
        
        {/* NOVO BOTÃO: Chama a página emojis.tsx que acabamos de criar */}
        <Link href="/(tabs)/emojisPage" style={styles.menuButton}>
          Criar Pôster (Stickers/Emojis)
        </Link>

        {/* Caso tenha a tela sobre */}
        <Link href="/about" style={styles.menuButton}>
          Sobre o App
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e', // Fundo escuro padrão do Prime
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#00a8e1', // Azul Prime
  },
  menuContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 20, // Espaçamento entre os botões
  },
  menuButton: {
    backgroundColor: '#1a1d21', // Fundo mais escuro para botões secundários
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '85%',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333333',
  },
  menuButtonPrimary: {
    backgroundColor: '#00a8e1', // Botão de destaque com a cor do Prime
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '85%',
    overflow: 'hidden',
  }
});