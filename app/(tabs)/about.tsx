import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";


export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Sobre</Text>
      <Link href="/" style={styles.button}>
       GO back to index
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
      color: 'red'
    },

    button: {
      fontSize: 20,
      textDecorationLine: 'underline',
      color: '#096a2f',
    },
});
