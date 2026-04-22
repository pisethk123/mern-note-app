import { type FC } from "react";
import { Container, Navbar } from "react-bootstrap";

const NavBar: FC = () => {
  return (
    <Navbar>
      <Container>
        <Navbar.Brand href="#home">MERN CRUD Operation</Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default NavBar;
