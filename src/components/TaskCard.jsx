import React from "react";
import { useDispatch } from "react-redux";
import { deleteTask } from "../features/tasks/tasksSlice";

function TaskCard({ task, index }) {
  const dispatch = useDispatch();

  return (
    <div className="task-card">
      <h5>{task.name}</h5>
      <p>{task.description}</p>
      <p>Due Date: {task.date}</p>

      <button
        className="delete-btn"
        onClick={() => dispatch(deleteTask(index))}
      >
        Remove
      </button>
    </div>
  );
}

export default TaskCard;