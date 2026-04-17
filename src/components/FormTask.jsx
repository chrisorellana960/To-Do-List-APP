import React from "react";
import { Form, Button } from "react-bootstrap";

function FormTask() {
  return (
    <div className="form-container">
      <Form>
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" />
        </Form.Group>

        <Form.Group>
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" />
        </Form.Group>

        <Form.Group>
          <Form.Label>Due Date</Form.Label>
          <Form.Control type="date" />
        </Form.Group>

        <Button className="add-btn">ADD GOAL</Button>
      </Form>
    </div>
  );
}

export default FormTask;