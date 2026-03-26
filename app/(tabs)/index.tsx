import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";


export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Prime fofo</Text>
      <Link href="/" style={styles.button}>
       GO to about
      </Link>
    </View>
  );  
}

const styles = StyleSheet.create({
    container:{
      flex:1,
      backgroundColor: '#25292e',
      alignItems: 'center',
      justifyContent: 'center',
    },
    text:{
      color: 'white'
    },

    button: {
      fontSize: 20,
      textDecorationLine: 'underline',
      color: '#fff',
    },
});