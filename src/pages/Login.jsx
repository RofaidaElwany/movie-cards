import React from "react";
import { Container, Form, Button } from "react-bootstrap";
import "./login.css";

// Note: Navbar has been removed from this page.

function Login() {
  return (
    <Container>
      <h2 className="text-center mb-4">🔐 Login</h2>
      <Form className="auth-form">
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" />
        </Form.Group>

        <div className="d-grid gap-2">
          <Button variant="primary" type="submit">
            Login
          </Button>
          <Button variant="danger" type="button">
            Login with Google
          </Button>
        </div>
      </Form>
    </Container>
  );
}

export default Login;
