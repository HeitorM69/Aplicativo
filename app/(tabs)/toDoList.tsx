import { Link } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTarefas } from "../../hooks/useTarefas"; // Confirme se o caminho do seu hook está correto

export default function ToDoListScreen(){
    const { tarefas, novaTarefa, setNovaTarefa, adicionarTarefa, removerTarefa} = useTarefas();

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Minhas Tarefas 📝</Text>

            <View style={styles.inputContainer}>
                <TextInput 
                    style={styles.input} 
                    placeholder="O que você precisa assistir/fazer?" 
                    placeholderTextColor="#999" // Cor do texto de fundo
                    value={novaTarefa} 
                    onChangeText={setNovaTarefa}
                />
                {/* Trocamos o <Button> padrão por um TouchableOpacity para ficar mais bonito e combinando com o tema */}
                <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
                    <Text style={styles.textoBotaoAdicionar}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList 
                data={tarefas} 
                keyExtractor={(item) => item.id} 
                // Mensagem para quando não tiver nenhuma tarefa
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

            {/* Link para voltar ao menu inicial */}
            <Link href="/" style={styles.buttonVoltar}>
               Voltar para o Início
            </Link>
        </View>
    );
}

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