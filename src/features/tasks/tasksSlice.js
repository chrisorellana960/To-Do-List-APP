import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000";

// GET TASKS
export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => {
    const response = await axios.get(`${API_URL}/getTasks`, {
      headers: {
        Authorization: "mi_apikey_123"
      }
    });

    return response.data;
  }
);

// ADD TASK
export const addTaskAsync = createAsyncThunk(
  "tasks/addTaskAsync",
  async (taskData) => {
    const response = await axios.post(
      `${API_URL}/addTask`,
      {
        title: taskData.name,
        description: taskData.description,
        deadline: taskData.date
      },
      {
        headers: {
          Authorization: "mi_apikey_123"
        }
      }
    );

    return response.data.task;
  }
);

// DELETE TASK
export const deleteTaskAsync = createAsyncThunk(
  "tasks/deleteTaskAsync",
  async (id) => {
    await axios.delete(`${API_URL}/removeTask/${id}`, {
      headers: {
        Authorization: "mi_apikey_123"
      }
    });

    return id;
  }
);

const initialState = {
  tasks: []
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // GET
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
      })

      // ADD
      .addCase(addTaskAsync.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })

      // DELETE
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(
          (task) => task._id !== action.payload
        );
      });
  }
});

export default tasksSlice.reducer;