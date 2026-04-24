import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/tasksSlice";

function FormTask() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = () => {
    if (!name || !description || !date) return;

    dispatch(
      addTask({
        name,
        description,
        date,
      })
    );

    setName("");
    setDescription("");
    setDate("");
  };

  return (
    <div className="form-container">
      <Form>
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group>
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group>
          <Form.Label>Due Date</Form.Label>
          <Form.Control
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Form.Group>

        <Button className="add-btn" onClick={handleAdd}>
          ADD GOAL
        </Button>
      </Form>
    </div>
  );
}

export default FormTask;