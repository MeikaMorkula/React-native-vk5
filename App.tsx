
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { getTasks, saveTaskToStorage } from "./asyncStorage/Task";
import type { Task } from "./asyncStorage/Task";
import TodoTaskList from "./components/todoTaskList";
import TodoTextField from "./components/todoTextField";
import useTasks from "./hooks/useTasks";

export default function App() {
    const {tasks, content, setContent, addTask, toggleDone, removeTask} = useTasks();

  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo App</Text>

      <TodoTextField text={content} onTextChange={setContent} onAdd={addTask} />

      <TodoTaskList tasks={tasks} onClick={toggleDone} onRemove={removeTask}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
});
