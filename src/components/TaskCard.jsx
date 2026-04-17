import React from "react";

function TaskCard() {
  return (
    <div className="task-card">
      <h5>Name</h5>
      <p>Description</p>
      <p>Due Date: 10/10/2026</p>
      <button className="delete-btn">Remove</button>
    </div>
  );
}

export default TaskCard;