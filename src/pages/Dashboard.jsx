import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import useLocalStorage from "../hooks/useLocalStorage";

function Dashboard() {

  const [tasks, setTasks] = useLocalStorage(
    "taskflow_data",
    []
  )

  function addTask(nouvelleTache) {

    setTasks([...tasks, nouvelleTache])
  }

  return (
    <div>

      <h1>TaskFlow</h1>

      <TaskForm onAddTask={addTask} />

      <br />

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
        />
      ))}

    </div>
  )
}

export default Dashboard