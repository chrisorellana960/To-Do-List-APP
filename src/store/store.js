import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "../features/tasks/tasksSlice";
import goalsReducer from "../features/tasks/goalsSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    goals: goalsReducer
  }
});