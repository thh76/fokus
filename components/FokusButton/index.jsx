import { Pressable, StyleSheet, Text } from "react-native";

export const FokusButton = ({ title, onPress, icon, outline }) => {
  return (
    <Pressable
      style={[styles.button, outline && styles.buttonOutline]}
      onPress={onPress}
    >
      {icon}
      <Text
        style={[styles.buttonText, outline && styles.textOutline]}
      >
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
    paddingTop: 12,
    paddingBottom: 12,
  },
  buttonOutline: {
    backgroundColor: '#021123',
    borderWidth: 2,
    borderColor: '#B872FF',
    borderStyle: 'solid',
  },
  buttonText: {
    textAlign: 'center',
    color: '#021123',
    fontSize: 18,
  },
  textOutline: {
    color: '#B872FF',
  },
});
