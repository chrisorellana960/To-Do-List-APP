import React from "react";
import FormTask from "./components/FormTask";
import TaskList from "./components/TaskList";
import GoalList from "./components/GoalList";
import "./styles/main.css";
import { Container, Row, Col } from "react-bootstrap";

function App() {
  return (
    <Container fluid className="main-container">
      <Row>

        <Col md={4}>
          <FormTask />
        </Col>

        <Col md={4}>
        <h2>Tasks</h2>
          <TaskList />
        </Col>

        <Col md={4}>
        <h2>Goals</h2>
          <GoalList />
        </Col>

      </Row>
    </Container>
  );
}

export default App;
