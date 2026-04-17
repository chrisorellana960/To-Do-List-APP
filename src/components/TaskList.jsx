import React from "react";
import TaskCard from "./TaskCard";

function TaskList() {
  return (
    <div className="task-list">
      <TaskCard />
      <TaskCard />
      <TaskCard />
    </div>
  );
}

export default TaskList;