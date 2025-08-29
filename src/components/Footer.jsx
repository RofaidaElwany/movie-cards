import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 p-3 text-center">
      <Container>
        <p>&copy; {new Date().getFullYear()} Movie Cards. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;
