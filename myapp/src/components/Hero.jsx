import React from "react";
import { Container, Badge } from "react-bootstrap";

function Hero() {
  return (
    <Container className="text-center py-5" id="home">
      <Badge bg="success" className="mb-3">
        Available for Work
      </Badge>

      <h1 className="display-4">Hi, I'm Veronica</h1>

      <p className="lead">
        A passionate Web Developer creating modern and responsive web
        applications.
      </p>
    </Container>
  );
}

export default Hero;