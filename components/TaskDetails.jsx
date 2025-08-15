import { View, Text, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useTaskContext } from "../contexts/TaskContext";

export default function TaskDetails() {
  const { params } = useRoute();
  const { tasks } = useTaskContext();

  const task = tasks.find((t) => t.id === params.id);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tarefa não encontrada</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.name}</Text>
      <Text style={styles.label}>Descrição:</Text>
      <Text style={styles.text}>{task.description}</Text>

      <Text style={styles.label}>Data de Cadastro:</Text>
      <Text style={styles.text}>{task.data_cad ? new Date(task.data_cad).toLocaleString() : '-'}</Text>

      <Text style={styles.label}>Data de Conclusão:</Text>
      <Text style={styles.text}>{task.done && task.data_conc ? new Date(task.data_conc).toLocaleString() : '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: 'white',
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
  },
  text: {
    fontSize: 16,
  },
});
