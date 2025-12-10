// src/redux/store.js

/*
 * REDUX STORE CONFIGURATION
 The store is like a "global storage box" that holds
 all our tasks. Any component can access it!
 */

import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";

/*
 configureStore: Creates the Redux store
 tasks: The name of our state slice
 tasksReducer: The functions that update tasks
 */
const store = configureStore({
  reducer: {
    tasks: tasksReducer, // All task-related data lives here
  },
});

export default store;
