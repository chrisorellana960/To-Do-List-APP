import React from "react";
import { useSelector } from "react-redux";
import TaskCard from "./TaskCard";

function TaskList() {
  const tasks = useSelector((state) => state.tasks.tasks);

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <TaskCard key={index} task={task} index={index} />
      ))}
    </div>
  );
}

export default TaskList;