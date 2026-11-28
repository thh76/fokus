import { Pressable, StyleSheet, Text } from "react-native";

export const FokusButton = ({ title, onPress, icon }) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      {icon}
      <Text style={styles.buttonText}>
        {title}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#B872FF',
    borderRadius: 32,
    padding: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  buttonText: {
    textAlign: 'center',
    color: '#021123',
    fontSize: 18,
  },
});
