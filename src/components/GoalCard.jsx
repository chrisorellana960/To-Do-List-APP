import React from "react";
import { useDispatch } from "react-redux";
import { deleteGoalAsync } from "../features/tasks/goalsSlice";

function GoalCard({ goal }) {

  const dispatch = useDispatch();

  return (
    <div className="task-card">

      <h5>{goal.title}</h5>

      <p>{goal.description}</p>

      <p>Due Date: {goal.deadline}</p>

      <button
        className="delete-btn"
        onClick={() => dispatch(deleteGoalAsync(goal._id))}
      >
        Remove Goal
      </button>

    </div>
  );
}

export default GoalCard;