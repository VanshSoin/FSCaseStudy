import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

const NavBar = ({ activeTab, onTabChange, isLoggedIn, onLogout }) => {
  return (
    <Navbar className="navbar" sticky="top">
      <Container>
        <Navbar.Brand href="#" onClick={() => onTabChange('dashboard')}>
          📚 Student Portal
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {isLoggedIn && (
              <>
                <Nav.Link
                  href="#"
                  className={`text-white ${activeTab === 'dashboard' ? 'fw-bold' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabChange('dashboard');
                  }}
                >
                  Dashboard
                </Nav.Link>
                <Nav.Link
                  href="#"
                  className={`text-white ${activeTab === 'courses' ? 'fw-bold' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabChange('courses');
                  }}
                >
                  Courses
                </Nav.Link>
                <Nav.Link
                  href="#"
                  className={`text-white ${activeTab === 'enrolled' ? 'fw-bold' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabChange('enrolled');
                  }}
                >
                  My Courses
                </Nav.Link>
                <Nav.Link
                  href="#"
                  className={`text-white ${activeTab === 'feedback' ? 'fw-bold' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabChange('feedback');
                  }}
                >
                  Feedback
                </Nav.Link>
                <Nav.Link
                  href="#"
                  className="text-white"
                  onClick={(e) => {
                    e.preventDefault();
                    onLogout();
                  }}
                >
                  Logout
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
