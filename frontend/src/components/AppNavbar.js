import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AppNavbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to={isAuthenticated ? '/employees' : '/login'}>
          Employee Manager
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {isAuthenticated && (
              <>
                <Nav.Link as={Link} to="/employees">
                  Employees
                </Nav.Link>
                <Nav.Link as={Link} to="/employees/new">
                  Add Employee
                </Nav.Link>
              </>
            )}
          </Nav>
          <Nav className="ms-auto align-items-center">
            {isAuthenticated && <span className="text-white me-3">Hi, {user?.name || 'User'}</span>}
            {isAuthenticated ? (
              <Button variant="outline-light" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-light" size="sm" className="me-2">
                  Login
                </Button>
                <Button as={Link} to="/signup" variant="light" size="sm">
                  Signup
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
