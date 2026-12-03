import { Pressable, StyleSheet, Text, View } from "react-native";
import { IconCheck, IconPencil, IconTrash } from "../Icons";

export default function TaskItem({
  completed,
  text,
  onToggleComplete,
  onPressEdit,
  onPressDelete }) {
  return (
    <View style={[styles.card, completed && styles.cardCompleted]}>
      <Pressable
        style={styles.containerPressable}
        onPress={onToggleComplete}
      >
        <IconCheck checked={completed} />
      </Pressable>
      <Text style={styles.text}>
          {text}
        </Text>
      <Pressable
        onPress={onPressEdit}
      >
        <IconPencil />
      </Pressable>
      <Pressable
        onPress={onPressDelete}
      >
        <IconTrash />
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    //justifyContent: 'space-around',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#98A0A8',
    borderRadius: 8,
    //width: '90%',
    padding: 15,
    gap: 8,
  },
  cardCompleted: {
    backgroundColor: '#0F725C',
  },
  text: {
    flex: 1,
    fontSize: 18,
    color: '#021123',
    fontWeight: 'bold',
  }
})