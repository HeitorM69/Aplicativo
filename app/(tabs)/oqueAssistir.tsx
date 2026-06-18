import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OqueAssistirScreen() {
  const [serie, setSerie] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Função Mágica que consome a API REST (Web)
  const buscarSerieAleatoria = async () => {
    setLoading(true);
    try {
      // Sorteia um ID de série de 1 a 500
      const randomId = Math.floor(Math.random() * 500) + 1;
      
      // Faz a requisição para a API do TVMaze
      const resposta = await fetch(`https://api.tvmaze.com/shows/${randomId}`);
      const dados = await resposta.json();
      
      // Verifica se a API devolveu uma série válida
      if (dados && dados.name) {
        setSerie(dados);
      } else {
        // Se a série foi apagada da API, ele tenta outra vez sozinho
        buscarSerieAleatoria();
      }
    } catch (erro) {
      console.error("Erro ao buscar API:", erro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Roleta Prime 🎲</Text>
      <Text style={styles.subtitle}>Sorteie uma série para maratonar hoje!</Text>

      <View style={styles.card}>
        {loading ? (
          <ActivityIndicator size="large" color="#00a8e1" />
        ) : serie ? (
          <>
            {serie.image?.original ? (
              <Image source={{ uri: serie.image.original }} style={styles.poster} />
            ) : (
              <View style={[styles.poster, styles.noImage]}>
                 <Text style={{ color: '#888' }}>Sem Imagem na API</Text>
              </View>
            )}
            <Text style={styles.serieTitle}>{serie.name}</Text>
            <Text style={styles.serieGenres}>
              {serie.genres?.join(' • ') || 'Gênero Desconhecido'}
            </Text>
          </>
        ) : (
          <Text style={styles.placeholderText}>Toque no botão abaixo para puxar uma série da API!</Text>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={buscarSerieAleatoria}>
        <MaterialIcons name="shuffle" size={24} color="#fff" />
        <Text style={styles.buttonText}>Sortear Série</Text>
      </TouchableOpacity>

      <Link href="/" style={styles.backButton}>
        ← Voltar para o Início
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 14,
    color: '#00a8e1',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 5,
  },
  card: {
    backgroundColor: '#1a1d21',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: '90%',
    minHeight: 380,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 30,
  },
  poster: {
    width: 180,
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },
  noImage: {
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serieTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  serieGenres: {
    fontSize: 14,
    color: '#00a8e1',
    marginTop: 5,
  },
  placeholderText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#00a8e1',
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    color: '#888',
    fontSize: 16,
    marginTop: 30,
    padding: 10,
  },
});
