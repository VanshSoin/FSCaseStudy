import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Button } from '@mui/material';

const Home = () => {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: 'calc(100vh - 56px)',
      display: 'flex',
      alignItems: 'center',
      color: 'white'
    }}>
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <h1 className="display-4 fw-bold mb-4">
              Welcome to Student Course Management Portal
            </h1>
            <p className="lead mb-4">
              Discover amazing courses, manage your enrollments, and share your feedback with our community.
            </p>
            <div className="d-flex gap-3">
              <Button
                variant="contained"
                size="large"
                href="/login"
                sx={{
                  backgroundColor: 'white',
                  color: '#667eea',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: '#f0f0f0'
                  }
                }}
              >
                Login
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="/register"
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'white'
                  }
                }}
              >
                Register
              </Button>
            </div>
          </Col>
          <Col md={6} className="text-center">
            <div style={{ fontSize: '8rem' }}>
              📚
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
