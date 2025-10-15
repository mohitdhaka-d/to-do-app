import React, { useState , useEffect } from "react";
import Navbar from "./components/Navbar";
import Task from "./components/Task";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {localStorage.setItem("tasks",JSON.stringify(tasks))},[tasks]);

  const handleAddTask = (newTask) => {
    if (newTask.trim() === "") return; // ignore empty
    setTasks((prevTasks) => [...prevTasks,{ text: newTask, completed: false }]);
    console.log(newTask);
  };

   const handleClearAll = () => {
    localStorage.removeItem("tasks");
    setTasks([]); // clear from state too
  };

  return (
    <div>
      <Navbar onAddTask={handleAddTask} />
      <button
        onClick={handleClearAll}
        className="clear-all"
      >Clear ALL</button>
      <Task tasks={tasks} setTask={setTasks}/>
    </div>
  );
}

export default App;