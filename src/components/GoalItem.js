import { StyleSheet, View, Text, Pressable } from "react-native";
import { COLORS } from "../theme/colors";

export default function GoalItem({ id, text, onDelete }) {
  return (
    <View style={styles.goalItem}>
      <Pressable
        android_ripple={{ color: "#210644" }}
        onPress={() => onDelete(id)}
        style={({ pressed }) => pressed && styles.pressedItem}
      >
        <Text style={styles.goalText}>{text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 8,
    backgroundColor: COLORS.secondary,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pressedItem: {
    opacity: 0.7,
  },
  goalText: {
    color: "#fff",
    padding: 12,
    fontSize: 15,
  },
});
