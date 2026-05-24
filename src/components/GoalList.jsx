import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import GoalCard from "./GoalCard";
import { fetchGoals } from "../features/tasks/goalsSlice";

function GoalList() {

  const dispatch = useDispatch();

  const goals = useSelector((state) => state.goals.goals);

  useEffect(() => {
    dispatch(fetchGoals());
  }, [dispatch]);

  return (
    <div className="task-list">

      {goals.map((goal, index) => (
        <GoalCard key={index} goal={goal} />
      ))}

    </div>
  );
}

export default GoalList;