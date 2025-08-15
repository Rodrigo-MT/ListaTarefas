import { createContext, useState, useContext } from "react";

export const TaskContext = createContext({
  tasks: [],
  addTask: (task) => { },
  finishTask: (task) => { },
  removeTask: (task) => { },
  clearTasks: () => { },
});

export const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: new Date().toISOString(), description: "task", done: false },
  ]);

  const addTask = (task) => {
    console.log("new task: ", task);
    setTasks((prevTasks) => {
      return [...prevTasks, task];
    });
  };

  const removeTask = (task) => {
    setTasks((prevTasks) => {
      return prevTasks.filter((t) => t.id !== task.id);
    });
  };

const finishTask = (updatedTask) => {
  setTasks((prevTasks) =>
    prevTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t))
  );
};


  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, removeTask, finishTask, clearTasks }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  return useContext(TaskContext);
}
