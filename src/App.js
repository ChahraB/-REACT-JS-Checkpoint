import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

function App() {
  return (
    <>
      <div className="App">
        
        <Navbar expand="lg" className="bg-body-tertiary">
          <Container>
            <Navbar.Brand href="#home">Application</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Accueil</Nav.Link>
                <Nav.Link href="#features">Fonctionnalités</Nav.Link>
                <Nav.Link href="#pricing">Prix</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        
        <div className="bg-light p-5 rounded-lg m-3">
          <Container>
            <h1 className="display-4">Bienvenue sur notre application !</h1>
            <p className="lead">
              notre application contient des cartes
            </p>
            <hr className="my-4" />
            <p>
              Utilisez les boutons ci-dessous pour explorer les fonctionnalités.
            </p>
            <Button variant="primary" className="me-2">En savoir plus</Button>
            <Button variant="outline-secondary">Contact</Button>
          </Container>
        </div>

        
        <Container className="mt-5 mb-5">
          <Row>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Carte 1</Card.Title>
                  <Card.Text>
                   premiere carte
                  </Card.Text>
                  <Button variant="primary">Voir plus</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Carte 2</Card.Title>
                  <Card.Text>
                    deuxiemme carte
                  </Card.Text>
                  <Button variant="primary">Voir plus</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Carte 3</Card.Title>
                  <Card.Text>
                    troisième carte
                  </Card.Text>
                  <Button variant="primary">plus</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;