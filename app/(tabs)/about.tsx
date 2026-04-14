import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      
      <View style={styles.card}>
        <Text style={styles.title}>Sobre o Prime Fofo 🍿</Text>
        
        <Text style={styles.description}>
          O <Text style={styles.highlight}>Prime Fofo</Text> é o seu assistente pessoal de entretenimento! 
          Desenvolvido como um recomendador de filmes e séries, nosso objetivo é ajudar você a explorar 
          os melhores títulos do catálogo.
        </Text>

        <Text style={styles.description}>
          Além de navegar pela nossa galeria interativa com os maiores sucessos, você pode usar a nossa 
          Lista de Tarefas para anotar tudo o que deseja assistir e não esquecer de nenhum episódio!
        </Text>

        <Text style={styles.footerText}>
          Desenvolvido com ❤️ para o projeto de React Native.
        </Text>
      </View>

      <Link href="/" style={styles.button}>
       Voltar para o Início
      </Link>
      
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#25292e', // Mantendo o padrão escuro
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    },
    card: {
      backgroundColor: '#1a1d21', // Fundo um pouco mais escuro para criar um "cartão"
      padding: 25,
      borderRadius: 15,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
      marginBottom: 30,
      width: '100%',
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: '#00a8e1', // Azul Prime
      marginBottom: 15,
      textAlign: 'center',
    },
    description: {
      fontSize: 16,
      color: '#cccccc', // Cinza claro para leitura confortável
      textAlign: 'center',
      marginBottom: 15,
      lineHeight: 24, // Espaçamento entre as linhas para ficar mais elegante
    },
    highlight: {
      color: '#ffffff',
      fontWeight: 'bold',
    },
    footerText: {
      fontSize: 14,
      color: '#888888',
      textAlign: 'center',
      marginTop: 20,
      fontStyle: 'italic',
    },
    button: {
      backgroundColor: '#00a8e1', // Transformamos o link em um botão azul
      color: '#ffffff',
      fontSize: 18,
      fontWeight: 'bold',
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 8,
      overflow: 'hidden',
      textAlign: 'center',
    },
});