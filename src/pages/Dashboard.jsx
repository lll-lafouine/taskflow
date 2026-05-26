import useLocalStorage from "../hooks/useLocalStorage";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Dashboard() {

  const [tasks, setTasks] = useLocalStorage(
  "taskflow_data",
  []
)

  const savedTasks = localStorage.getItem("taskflow_data")

  return savedTasks ? JSON.parse(savedTasks) : []
})
useEffect(() => {

  localStorage.setItem(
    "taskflow_data",
    JSON.stringify(tasks)
  )

}, [tasks])

  function addTask(nouvelleTache) {

    setTasks([...tasks, nouvelleTache])
  }

  return (
    <div>

      <h2>Dashboard</h2>

      <TaskForm onAddTask={addTask} />

      <br />

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}

    </div>
  )
}

export default Dashboard