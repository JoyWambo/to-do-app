// src/components/Task.js

/*
TASK COMPONENT
Displays individual task with actions:
 Toggle complete/incomplete
 Edit description
 Delete task
 */

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask, editTask } from "../redux/tasksSlice";

function Task({ task, index }) {
  /*
   STATE & REDUX
   */
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.description);

  /*
  TOGGLE TASK STATUS
   Mark task as done/not done
   */
  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  /*
   DELETE TASK
  Remove task from list with confirmation
   */
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(task.id));
    }
  };

  /*
START EDITING
   Enable edit mode
   */
  const startEdit = () => {
    setIsEditing(true);
    setEditValue(task.description);
  };

  /*
SAVE EDIT
Save changes and exit edit mode
   */
  const saveEdit = () => {
    if (editValue.trim() === "") {
      alert("⚠️ Task description cannot be empty!");
      return;
    }

    dispatch(
      editTask({
        id: task.id,
        description: editValue.trim(),
      })
    );

    setIsEditing(false);
  };

  /*
   CANCEL EDIT
   Discard changes and exit edit mode
   */
  const cancelEdit = () => {
    setEditValue(task.description);
    setIsEditing(false);
  };

  /*
   HANDLE KEY PRESS
   Save on Enter, cancel on Escape
   */
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  return (
    <div
      className={`task-item ${task.isDone ? "task-done" : ""}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* TASK NUMBER  */}
      <div className="task-number">#{index + 1}</div>

      {/*  CHECKBOX  */}
      <div
        className={`task-checkbox ${task.isDone ? "checked" : ""}`}
        onClick={handleToggle}
        role="checkbox"
        aria-checked={task.isDone}
      >
        {task.isDone && <span className="checkmark">✓</span>}
      </div>

      {/* TASK CONTENT  */}
      <div className="task-content">
        {isEditing ? (
          /* EDIT MODE */
          <input
            type="text"
            className="task-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
        ) : (
          /* DISPLAY MODE */
          <span className="task-description">{task.description}</span>
        )}
      </div>

      {/*  ACTION BUTTONS  */}
      <div className="task-actions">
        {isEditing ? (
          <>
            {/* SAVE & CANCEL BUTTONS */}
            <button
              className="action-btn save-btn"
              onClick={saveEdit}
              title="Save"
            >
              ✓
            </button>
            <button
              className="action-btn cancel-btn"
              onClick={cancelEdit}
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            {/* EDIT & DELETE BUTTONS */}
            <button
              className="action-btn edit-btn"
              onClick={startEdit}
              title="Edit"
            >
              ✏️
            </button>
            <button
              className="action-btn delete-btn"
              onClick={handleDelete}
              title="Delete"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Task;
