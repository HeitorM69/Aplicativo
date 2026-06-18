import { Link } from "expo-router";
import React, { useState } from "react"; // IMPORTANTE: Precisamos do useState aqui!
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTarefas } from "../../hooks/useTarefas";

export default function ToDoListScreen(){
    // 1. Puxamos apenas as funções que o hook realmente tem
    const { tarefas, adicionarTarefa, removerTarefa } = useTarefas();

    // 2. Criamos a variável que guarda o que o usuário digita AQUI na tela
    const [novaTarefa, setNovaTarefa] = useState('');

    // 3. A FUNÇÃO PONTE: Pega o texto e manda pro hook do jeito certo
    const lidarComAdicionar = () => {
        adicionarTarefa(novaTarefa); // Manda o texto que foi digitado
        setNovaTarefa(''); // Limpa o input logo em seguida
    };

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Minhas Tarefas 📝</Text>

            <View style={styles.inputContainer}>
                <TextInput 
                    style={styles.input} 
                    placeholder="O que você precisa assistir/fazer?" 
                    placeholderTextColor="#999" 
                    value={novaTarefa} 
                    onChangeText={setNovaTarefa}
                />
                
                {/* 4. MUDANÇA AQUI: Chamamos a função ponte no onPress */}
                <TouchableOpacity style={styles.botaoAdicionar} onPress={lidarComAdicionar}>
                    <Text style={styles.textoBotaoAdicionar}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList 
                data={tarefas} 
                keyExtractor={(item) => item.id} 
                ListEmptyComponent={
                    <Text style={styles.textoVazio}>Você não tem nenhuma tarefa pendente.</Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.tarefaContainer}>
                        <Text style={styles.tarefaTexto}>{item.texto}</Text>
                        <TouchableOpacity onPress={() => removerTarefa(item.id)} style={styles.botaoRemover}>
                            <Text style={styles.remover}>X</Text>
                        </TouchableOpacity>
                    </View> 
                )}
            />

            <Link href="/" style={styles.buttonVoltar}>
               Voltar para o Início
            </Link>
        </View>
    );
}

// ... seus styles continuam exatamente iguais aqui embaixo ...

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#25292e' // Fundo do app
  },
  titulo: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 20,
    color: '#00a8e1' // Azul Prime
  },
  inputContainer: { 
    flexDirection: 'row', 
    marginBottom: 20,
    alignItems: 'center'
  },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#444', 
    padding: 12, 
    borderRadius: 8, 
    marginRight: 10,
    color: '#fff', // Texto digitado fica branco
    backgroundColor: '#333333' // Fundo do input um pouco mais claro que a tela
  },
  botaoAdicionar: {
    backgroundColor: '#00a8e1', // Azul Prime
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2, // Sombra Android
  },
  textoBotaoAdicionar: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold'
  },
  tarefaContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    backgroundColor: '#1a1d21', // Fundo das tarefas diferente do fundo principal para dar destaque
    padding: 15,
    marginBottom: 10, 
    borderRadius: 8, 
    alignItems: 'center',
    elevation: 2,
  },
  tarefaTexto: { 
    fontSize: 16,
    color: '#ffffff', // Texto da tarefa branco
    flex: 1, // Faz o texto ocupar o espaço disponível e não empurrar o X para fora
  },
  botaoRemover: {
    padding: 5,
  },
  remover: { 
    fontSize: 18, 
    color: '#ff4444', // Vermelho mais vivo para o botão de deletar
    fontWeight: 'bold'
  },
  textoVazio: {
    color: '#cccccc',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  buttonVoltar: {
    fontSize: 18,
    textDecorationLine: 'underline',
    color: '#096a2f',
    textAlign: 'center',
    marginTop: 15,
    padding: 10,
  },
});