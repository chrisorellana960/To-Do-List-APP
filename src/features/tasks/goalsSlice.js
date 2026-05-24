import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000";

// GET GOALS
export const fetchGoals = createAsyncThunk(
  "goals/fetchGoals",
  async () => {
    const response = await axios.get(`${API_URL}/getGoals`, {
      headers: {
        Authorization: "mi_apikey_123"
      }
    });

    return response.data;
  }
);

// ADD GOAL
export const addGoalAsync = createAsyncThunk(
  "goals/addGoalAsync",
  async (goalData) => {
    const response = await axios.post(
      `${API_URL}/addGoal`,
      {
        title: goalData.name,
        description: goalData.description,
        deadline: goalData.date
      },
      {
        headers: {
          Authorization: "mi_apikey_123"
        }
      }
    );

    return response.data.goal;
  }
);

// DELETE GOAL
export const deleteGoalAsync = createAsyncThunk(
  "goals/deleteGoalAsync",
  async (id) => {
    await axios.delete(`${API_URL}/removeGoal/${id}`, {
      headers: {
        Authorization: "mi_apikey_123"
      }
    });

    return id;
  }
);

const initialState = {
  goals: []
};

const goalsSlice = createSlice({
  name: "goals",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // GET
      .addCase(fetchGoals.fulfilled, (state, action) => {
        state.goals = action.payload;
      })

      // ADD
      .addCase(addGoalAsync.fulfilled, (state, action) => {
        state.goals.push(action.payload);
      })

      // DELETE
      .addCase(deleteGoalAsync.fulfilled, (state, action) => {
        state.goals = state.goals.filter(
          (goal) => goal._id !== action.payload
        );
      });
  }
});

export default goalsSlice.reducer;