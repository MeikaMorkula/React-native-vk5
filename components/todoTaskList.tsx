import { SwipeListView } from "react-native-swipe-list-view";
import TodoRow from "./todoRow";
import type { Task } from "../asyncStorage/Task";
import { View, StyleSheet, Pressable, Text } from "react-native";

type props = {
  tasks: Task[];
  onClick: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function TodoTaskList({ tasks, onClick, onRemove }: props) {
  return (
    <SwipeListView
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TodoRow task={item} onDone={onClick}></TodoRow>
      )}
      renderHiddenItem={({ item }) => (
        <View style={styles.rowBack}>
          <Pressable onPress={() => onRemove(item.id)}>
            <Text style={styles.remove}>Delete</Text>
          </Pressable>
        </View>
      )}
      rightOpenValue={-75}
      disableRightSwipe
    ></SwipeListView>
  );
}

const styles = StyleSheet.create({
  rowFront: {
    backgroundColor: "#f9f9f9",
    borderBottomWidth: 1,
    borderColor: "#eee",
    padding: 25,
  },
  rowBack: {
    backgroundColor: "#ddd",
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingRight: 15,
   
  },
  remove: {
    color: "red",
  },
});
