// src/components/ListTask.js

/*
 LIST TASK COMPONENT
 Displays filtered list of tasks
 */

import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  /*
   GET DATA FROM REDUX STORE
   useSelector: Reads data from Redux
   */
  const { tasks, filter } = useSelector((state) => state.tasks);

  /*
   FILTER TASKS
   Show tasks based on current filter
   */
  const getFilteredTasks = () => {
    switch (filter) {
      case "done":
        return tasks.filter((task) => task.isDone); // Only completed
      case "notDone":
        return tasks.filter((task) => !task.isDone); // Only pending
      default:
        return tasks; // Show all
    }
  };

  const filteredTasks = getFilteredTasks();

  /*
  EMPTY STATE
   * Show message when no tasks match filter
   */
  if (filteredTasks.length === 0) {
    return (
      <div className="tasks-container">
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3 className="empty-title">No tasks found</h3>
          <p className="empty-message">
            {filter === "done" && "You haven't completed any tasks yet."}
            {filter === "notDone" && "All tasks are completed! Great job! 🎉"}
            {filter === "all" && "Add a task to get started."}
          </p>
        </div>
      </div>
    );
  }

  /*
   RENDER TASK LIST
   Map through filtered tasks and render each
   */
  return (
    <div className="tasks-container">
      <h3 className="section-title">
        <span className="section-icon"></span>
        Your Tasks ({filteredTasks.length})
      </h3>

      <div className="tasks-list">
        {filteredTasks.map((task, index) => (
          <Task key={task.id} task={task} index={index} />
        ))}
      </div>
    </div>
  );
}

export default ListTask;
