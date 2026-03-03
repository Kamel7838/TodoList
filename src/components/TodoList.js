import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const addOrEditTask = () => {
    if (!text.trim()) return;

    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask ? { ...task, name: text } : task
        )
      );
      setEditingTask(null);
    } else {
      setTasks([
        ...tasks,
        { id: Date.now().toString(), name: text, completed: false },
      ]);
    }

    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setText(task.name);
    setEditingTask(task.id);
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{formattedDate}</Text>
      </View>

      <Text style={styles.title}>Todo List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Ajouter une tâche"
          placeholderTextColor="#ffffff"
          style={styles.input}
        />
        <TouchableOpacity style={styles.button} onPress={addOrEditTask}>
          <Text style={styles.buttonText}>{editingTask ? "OK" : "+"}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 20 }}>
        {tasks.map((item) => (
          <View key={item.id} style={styles.task}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={{ fontSize: 16 }}>
                {item.completed ? "✅" : "⬜"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ flex: 1, marginLeft: 10 }}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={[styles.taskText, item.completed && styles.completed]}>
                {item.name}
              </Text>
            </TouchableOpacity>

            <View style={styles.buttons}>
              <TouchableOpacity onPress={() => startEdit(item)}>
                <Text style={styles.edit}>Modifier</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.delete}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 15,
    flex: 1,
    backgroundColor: "#380038",
    paddingHorizontal: 15,
    alignItems: "center",
  },
  header: {
    width: "100%",
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#4d004d",
    borderRadius: 8,
    marginTop: 10,
  },
  headerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 10,
  },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#f18bff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#ff0066",
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
  },
  scrollContainer: {
    width: "100%",
  },
  task: {
    flexDirection: "row",
    backgroundColor: "#ff00e6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: "#fff",
  },
  checkbox: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  taskText: {
    color: "#fff",
    fontSize: 16,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "white",
    opacity: 0.7,
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  edit: {
    color: "#fff",
    marginRight: 10,
    fontSize: 16,
  },
  delete: {
    color: "white",
    fontSize: 18,
  },
});