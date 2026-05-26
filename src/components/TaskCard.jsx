import { Link } from "react-router-dom";

function TaskCard({ task }) {

  return (

    <Link
      to={`/task/${task.id}`}
      style={{ textDecoration: "none", color: "black" }}
    >

      <div style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "10px"
      }}>

        <h3>{task.titre}</h3>

        <p>{task.description}</p>

        <strong>{task.statut}</strong>

      </div>

    </Link>
  )
}

export default TaskCard