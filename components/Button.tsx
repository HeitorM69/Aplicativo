import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Pressable, StyleSheet, Text, View } from "react-native";
type Props = { 
    label: string;
    theme?: "primary";
    onPress?: () => void;
};

export default function Button({ label, theme , onPress}: Props) {
  if (theme === "primary") {
    return (
      <View
        style={[
          styles.buttonContainer,
          { borderWidth: 4, borderColor: "#1e90ff", borderRadius: 10 },
        ]}
      >
        <Pressable
          style={[styles.button, { backgroundColor: "#1e90ff" }]}
          onPress={onPress}
        >
          <FontAwesome
            name="picture-o"
            size={18}
            color="#fff"
            style={styles.buttonIcon}
          />
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      </View>
    );
  }
    return(
        <View style={styles.buttonContainer}>
            <Pressable style={styles.button} onPress={() => alert('You clicked the button!')}>
                <Text style={styles.buttonLabel}>
                    {label}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
        width : 320,
        height : 60,
        marginHorizontal : 20,
        marginVertical : 10,
        alignContent : 'center',
        justifyContent : 'center',
        padding : 3,
    },
    button: {
        borderRadius: 10,
        width: '100%',
        height: '100%',
        backgroundColor: '#1e90ff',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    buttonLabel: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    buttonIcon: {
        paddingRight: 10,
        },
    });
