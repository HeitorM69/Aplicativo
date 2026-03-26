import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";



export default function Index() {
  return (
    <>
    <Stack.Screen options={{title: 'Oops! Not found'}}/>
    <View style={styles.container}>
        <Link href="/" style={styles.button}>
        GO back to screen
        </Link>
        </View>
    </>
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