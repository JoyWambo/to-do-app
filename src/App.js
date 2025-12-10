// src/App.js

/*
 MAIN APP COMPONENT
 Contains the entire todo app structure
 */

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "./redux/tasksSlice";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

function App() {
  /*
   REDUX HOOKS
   useSelector: Read data from Redux store
   useDispatch: Send actions to Redux store
   */
  const dispatch = useDispatch();
  const { filter } = useSelector((state) => state.tasks);

  /*
   HANDLE FILTER CHANGE
   Dispatch setFilter action to change filter
   */
  const handleFilterChange = (filterValue) => {
    dispatch(setFilter(filterValue));
  };

  return (
    <div className="App">
      {/*  BACKGROUND ANIMATION  */}
      <div className="animated-background">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      {/*  MAIN CARD CONTAINER */}
      <div className="main-card">
        {/*  HEADER  */}
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">
              <span className="title-icon">✓</span>
              Redux Todo App
            </h1>
            <p className="app-subtitle">
              Manage your tasks with Redux state management
            </p>
          </div>
        </header>

        {/* ADD TASK SECTION  */}
        <AddTask />

        {/*FILTER BUTTONS  */}
        <div className="filter-section">
          <h3 className="filter-title">
            <span className="filter-icon">🔍</span>
            Filter Tasks
          </h3>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => handleFilterChange("all")}
            >
              <span className="btn-icon">📋</span>
              All Tasks
            </button>
            <button
              className={`filter-btn ${filter === "done" ? "active" : ""}`}
              onClick={() => handleFilterChange("done")}
            >
              <span className="btn-icon">✅</span>
              Completed
            </button>
            <button
              className={`filter-btn ${filter === "notDone" ? "active" : ""}`}
              onClick={() => handleFilterChange("notDone")}
            >
              <span className="btn-icon">⏳</span>
              Pending
            </button>
          </div>
        </div>

        {/* TASKS LIST  */}
        <ListTask />

        {/*  FOOTER  */}
        <footer className="app-footer">
          <p>Built with ❤️ using React & Redux Toolkit</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
