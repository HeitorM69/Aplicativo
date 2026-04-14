import { Link } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Image, StyleSheet, Text, TextInput, View } from "react-native";

// Array atualizado com links reais de pôsteres em alta qualidade
const filmesPrime = [
  { id: '1', titulo: 'Os Anéis de Poder', url: 'https://image.tmdb.org/t/p/w500/mYLOqiStMxDK3fND17cMwflkUr.jpg' },
  { id: '2', titulo: 'Saltburn', url: 'https://image.tmdb.org/t/p/w500/qjhahNLSZ705B5JP92YYcmp23I4.jpg' },
  { id: '3', titulo: 'The Boys', url: 'https://image.tmdb.org/t/p/w500/mY7SeH4HFFxW1hiI6cixm2wTqHl.jpg' },
  { id: '4', titulo: 'Fallout', url: 'https://image.tmdb.org/t/p/w500/vXadi0vFhpExHbrEUO41e8oBho7.jpg' },
  { id: '5', titulo: 'Matador de Aluguel', url: 'https://image.tmdb.org/t/p/w500/i9q5oDMB2SksLIf2qZq3sI1BItP.jpg' },
  { id: '6', titulo: 'Clube da Luta', url: 'https://image.tmdb.org/t/p/w500/r3pPehX4ik8NLYPpb5dF0wKihzN.jpg' },
  { id: '7', titulo: 'Interestelar', url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
  { id: '8', titulo: 'Oppenheimer', url: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
];

const { width } = Dimensions.get('window');
// Ajuste do tamanho para caber 2 capas por linha
const imageWidth = (width - 60) / 2; 
const imageHeight = imageWidth * 1.5; // Proporção de pôster de filme (mais alto que largo)

export default function GaleriaScreen() {
  const [pesquisa, setPesquisa] = useState('');

  // Filtra os filmes pela pesquisa (ignorando maiúsculas e minúsculas)
  const filmesFiltrados = filmesPrime.filter((filme) => 
    filme.titulo.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo Prime</Text>

      {/* Barra de Pesquisa */}
      <TextInput 
        style={styles.input} 
        placeholder="Pesquisar filme ou série..." 
        placeholderTextColor="#999"
        value={pesquisa} 
        onChangeText={setPesquisa}
      />

      {/* Galeria de Filmes */}
      <FlatList
        data={filmesFiltrados}
        keyExtractor={(item) => item.id}
        numColumns={2} 
        columnWrapperStyle={styles.linhaGrid}
        ListEmptyComponent={
            <Text style={styles.textoVazio}>Nenhum filme encontrado.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.fotoContainer}>
            <Image source={{ uri: item.url }} style={styles.imagem} />
            <Text style={styles.fotoTexto} numberOfLines={1}>{item.titulo}</Text>
          </View>
        )}
      />

      <Link href="/" style={styles.button}>
       Voltar para o Início
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#25292e', 
  },
  titulo: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 15,
    color: '#ffffff',
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 20,
    color: '#ffffff', 
    backgroundColor: '#333333', 
  },
  linhaGrid: {
    justifyContent: 'space-between',
  },
  fotoContainer: { 
    backgroundColor: '#1a1d21', 
    marginBottom: 15, 
    borderRadius: 8, 
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 10,
    width: imageWidth,
  },
  imagem: {
    width: imageWidth,
    height: imageHeight,
    // Adicionado um fundo neutro caso a imagem demore a carregar
    backgroundColor: '#333333', 
  },
  fotoTexto: { 
    fontSize: 14, 
    color: '#ffffff',
    marginTop: 8,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 5,
  },
  textoVazio: {
    color: '#ccc',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  button: {
    fontSize: 18,
    textDecorationLine: 'underline',
    color: '#096a2f',
    textAlign: 'center',
    marginTop: 15,
    padding: 10,
  },
});