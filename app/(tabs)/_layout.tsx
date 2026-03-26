import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from "expo-router";
export default function TabLayout(){
    return(
        <Tabs screenOptions={{tabBarActiveTintColor: '#f2009d', headerStyle: {backgroundColor: 'rgb(20, 230, 13)'}, headerShadowVisible: false, headerTintColor: '#9070db', tabBarStyle: { backgroundColor: 'rgb(20, 230, 13)'}}}>
            <Tabs.Screen name="index" options = {{title: 'Home', tabBarIcon: ({ color, focused})=> (<AntDesign name={focused ? 'reddit' : 'rest'} color={color}size={24}/>),}}/>
            <Tabs.Screen name="about" options = {{title: 'About', tabBarIcon: ({color, focused})=> (<Ionicons name={focused ? 'information-circle' : 'information-circle-outline' } color={color} size={24}/>),}}/>

        </Tabs>
    );
}