import React from "react";
import { useSelector } from "react-redux";
import TaskCard from "./TaskCard";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchTasks } from "../features/tasks/tasksSlice";

function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <TaskCard key={index} task={task} index={index} />
      ))}
    </div>
  );
}

export default TaskList;