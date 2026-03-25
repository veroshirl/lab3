import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Projects() {
  return (
    <Container className="py-5" id="projects">
      <h2 className="text-center mb-4">My Projects</h2>

      <Row>
        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/300"
            />
            <Card.Body>
              <Card.Title>Project One</Card.Title>
              <Card.Text>
                A responsive website built with React and Bootstrap.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/300"
            />
            <Card.Body>
              <Card.Title>Project Two</Card.Title>
              <Card.Text>
                A modern UI application using React components.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/300"
            />
            <Card.Body>
              <Card.Title>Project Three</Card.Title>
              <Card.Text>
                Portfolio website using Bootstrap grid system.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Projects;