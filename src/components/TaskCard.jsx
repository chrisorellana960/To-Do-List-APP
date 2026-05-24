import React from "react";
import { useDispatch } from "react-redux";
import { deleteTaskAsync } from "../features/tasks/tasksSlice";

function TaskCard({ task, index }) {
  const dispatch = useDispatch();

  return (
    <div className="task-card">
      <h5>{task.title}</h5>
      <p>{task.description}</p>
      <p>Due Date: {task.deadline}</p>

      <button
        className="delete-btn"
        onClick={() => dispatch(deleteTaskAsync(task._id))}
      >
        Remove
      </button>
    </div>
  );
}

export default TaskCard;