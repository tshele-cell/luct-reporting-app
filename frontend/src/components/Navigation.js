import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Navigation = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Update app state
    setUser(null);
    navigate('/login');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/dashboard">
          🎓 LUCT Reporting System
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {user && (
              <>
                <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/reports">Reports</Nav.Link>
                {user.role === 'lecturer' && (
                  <Nav.Link as={Link} to="/reports/submit">Submit Report</Nav.Link>
                )}
                {(user.role === 'prl' || user.role === 'pl') && (
                  <Nav.Link as={Link} to="/analytics">Analytics</Nav.Link>
                )}
                {user.role === 'pl' && (
                  <Nav.Link as={Link} to="/courses">Manage Courses</Nav.Link>
                )}
                {user.role === 'student' && (
                  <Nav.Link as={Link} to="/ratings">Rate Lectures</Nav.Link>
                )}
              </>
            )}
          </Nav>
          
          <Nav>
            {user ? (
              <div className="d-flex align-items-center">
                <span className="me-3 text-dark">
                  <strong>{user.name}</strong> ({user.role.toUpperCase()})
                </span>
                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;