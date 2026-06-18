import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{
        tabBarActiveTintColor: '#00a8e1', // O nosso Azul Prime Fofo para a aba selecionada
        tabBarInactiveTintColor: '#888888', // Cinza para as abas não selecionadas
        headerStyle: { 
          backgroundColor: '#1a1d21', // Fundo escuro do cabeçalho (top bar)
        }, 
        headerShadowVisible: false, // Remove a sombra/linha de baixo do cabeçalho
        headerTintColor: '#ffffff', // Texto do cabeçalho na cor branca
        tabBarStyle: { 
          backgroundColor: '#1a1d21', // Fundo escuro da barra de navegação inferior
          borderTopWidth: 0, // Remove a borda branca padrão do topo da barra
          elevation: 0,
        }
      }}
    >
      {/* Aba da Tela Inicial */}
      <Tabs.Screen 
        name="index" 
        options={{
          title: 'Início', 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={24} />
          ),
        }}
      />

      {/* Aba do To-Do List (Adicionado para completar o app!) */}
      <Tabs.Screen 
        name="toDoList" 
        options={{
          title: 'Tarefas', 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'list' : 'list-outline'} color={color} size={24} />
          ),
        }}
      />

      {/* Aba da Galeria */}
      <Tabs.Screen 
        name="gallery" // Obs: Se o seu arquivo se chama galeria.tsx, mude o name para "galeria"
        options={{
          title: 'Galeria', 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'images' : 'images-outline'} color={color} size={24} />
          ),
        }}
      />

      {/* Aba Sobre */}
      <Tabs.Screen 
        name="about" 
        options={{
          title: 'Sobre', 
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="oqueAssistir"
        options={{
          title: 'Roleta Prime',
          tabBarIcon: ({ color }) => <MaterialIcons name="casino" size={24} color={color} />,
        }}
      />

      </Tabs>

    
  );
}