// src/redux/tasksSlice.js

/*
 * TASKS SLICE - Redux Logic
 This file contains:
 Initial state (starting data)
 Reducers (functions that modify state)
 Actions (trigger the reducers)
 */

import { createSlice } from "@reduxjs/toolkit";

/*
 INITIAL STATE
 Starting data when app loads
 tasks: Array of task objects
 filter: Current filter ('all', 'done', 'notDone')
 */
const initialState = {
  tasks: [
    {
      id: 1,
      description: "Learn React basics",
      isDone: true,
    },
    {
      id: 2,
      description: "Master Redux state management",
      isDone: false,
    },
    {
      id: 3,
      description: "Build awesome projects",
      isDone: false,
    },
  ],
  filter: "all", // Options: 'all', 'done', 'notDone'
};

/*
CREATE SLICE
 createSlice automatically creates:
 Action creators
 Reducer functions
Action types
 */
const tasksSlice = createSlice({
  name: "tasks", // Name of this slice
  initialState, // Starting state
  reducers: {
    /*
ADD TASK
Adds a new task to the beginning of the array
     How it works:
     Takes description from action.payload
     Creates new task with unique id
     Adds to start of tasks array
     */
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(), // Unique ID using timestamp
        description: action.payload, // Description from form
        isDone: false, // New tasks are not done
      };
      state.tasks.unshift(newTask); // Add to beginning
    },

    /*
    TOGGLE TASK
    Marks task as done/not done
     How it works:
     Finds task by id
     Flips isDone value (true → false or false → true)
     */
    toggleTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone; // Toggle between true/false
      }
    },

    /*
     DELETE TASK
     Removes task from the array
     How it works:
     Filters out task with matching id
     Returns new array without that task
     */
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },

    /*
     EDIT TASK
     Updates task description
     How it works:
     Finds task by id
     Updates description with new text
     */
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.description = description; // Update description
      }
    },

    /*
     SET FILTER
     Changes which tasks are visible
     Options: 'all', 'done', 'notDone'
     */
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

// Export actions (to use in components)
export const { addTask, toggleTask, deleteTask, editTask, setFilter } =
  tasksSlice.actions;

// Export reducer (to use in store)
export default tasksSlice.reducer;
