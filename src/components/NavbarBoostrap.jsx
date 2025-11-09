import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../assets/Logo.png';
import '../css/NavbarBoostrap.css';


function NavbarBoostrap() {
  return (
    <Navbar expand="lg" bg="black" variant="dark"  className="border-bottom border-light" >
      <Container>
        <Navbar.Brand href="#home">
          <img
            src={logo}
            alt="Reddion Logo"
            style={{ width: '60px', marginRight: '10px' }}
          />
          <span style={{ color: 'white', fontWeight: '600' }}>Reddion</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" className="text-light">Inicio</Nav.Link>
            <Nav.Link href="#productos" className="text-light">Productos</Nav.Link>
            <Nav.Link href="#contacto" className="text-light">Contacto</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarBoostrap;
