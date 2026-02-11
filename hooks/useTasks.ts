import { useReducer, useState } from "react";

export interface Task {
  id: number;
  done: boolean;
  content: string;
}

type Action =
  | { type: "ADD"; content: string }
  | { type: "TOGGLE"; id: number }
  | { type: "REMOVE"; id: number };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), content: action.content, done: false },
      ];
    case "TOGGLE":
      return state.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task,
      );
    case "REMOVE":
      return state.filter((task) => task.id !== action.id);
    default:
      return state;
  }

  //return state;
}

export default function useTasks() {
  const [content, setContent] = useState("");
  const [tasks, dispatch] = useReducer(reducer, []);

  const addTask = () => {
    if (!content.trim()) return;
    dispatch({ type: "ADD", content: content.trim() });

    setContent("");
  };

  const toggleDone = (id: number) => {
    dispatch({ type: "TOGGLE", id: id });
  };

  const removeTask = (id: number) => {
    dispatch({ type: "REMOVE", id:id });
  };

  return {content, setContent, tasks, addTask, toggleDone, removeTask}
}
