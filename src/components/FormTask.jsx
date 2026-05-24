import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

import { useDispatch } from "react-redux";

import { addTaskAsync } from "../features/tasks/tasksSlice";
import { addGoalAsync } from "../features/tasks/goalsSlice";

function FormTask() {

  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  // LIMPIAR FORM
  const clearForm = () => {
    setName("");
    setDescription("");
    setDate("");
  };

  // ADD TASK
  const handleAddTask = () => {

    if (!name || !description || !date) return;

    dispatch(
      addTaskAsync({
        name,
        description,
        date,
      })
    );

    clearForm();
  };

  // ADD GOAL
  const handleAddGoal = () => {

    if (!name || !description || !date) return;

    dispatch(
      addGoalAsync({
        name,
        description,
        date,
      })
    );

    clearForm();
  };

  return (
    <div className="form-container">

      <Form>

        {/* NAME */}
        <Form.Group>
          <Form.Label>Name</Form.Label>

          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        {/* DESCRIPTION */}
        <Form.Group>
          <Form.Label>Description</Form.Label>

          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        {/* DATE */}
        <Form.Group>
          <Form.Label>Due Date</Form.Label>

          <Form.Control
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Form.Group>

        {/* BOTONES */}
        <div className="d-flex gap-2 mt-3">

          <Button
            className="add-btn"
            onClick={handleAddTask}
          >
            ADD TASK
          </Button>

          <Button
            className="add-btn goal-btn"
            onClick={handleAddGoal}
          >
            ADD GOAL
          </Button>

        </div>

      </Form>

    </div>
  );
}

export default FormTask;