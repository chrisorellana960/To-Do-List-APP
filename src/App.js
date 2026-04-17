import React from "react";
import FormTask from "./components/FormTask";
import TaskList from "./components/TaskList";
import "./styles/main.css";
import { Container, Row, Col } from "react-bootstrap";

function App() {
  return (
    <Container fluid className="main-container">
      <Row>
        <Col md={4}>
          <FormTask />
        </Col>
        <Col md={8}>
          <TaskList />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
