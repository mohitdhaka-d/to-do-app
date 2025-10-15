import "./Task.css"

function Task({ tasks , setTask}) {
   
   const handleToggle = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTask(updatedTasks);
  };

  return (
    <main className="home">
      <h2>All Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={task.completed ? "completed" : ""}
               onClick={() => handleToggle(index)
              }
            >
              <span
                className={`circle ${task.completed ? "checked" : ""}`}
              ></span>
              <span className="task-text">{task.text}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
export default Task;
