import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { Container, Button, Row, Col } from 'react-bootstrap';

import NavBar from './components/NavBar';
import Dashboard from './components/Dashboard';
import CourseList from './components/CourseList';
import EnrolledCourses from './components/EnrolledCourses';
import Feedback from './components/Feedback';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [showAuthForm, setShowAuthForm] = useState(null); // 'login', 'register', or null

  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
    }
  };

  const handleUnenroll = (courseId) => {
    setEnrolledCourses(enrolledCourses.filter(id => id !== courseId));
  };

  const handleSubmitFeedback = (feedback) => {
    setFeedbackList([...feedbackList, feedback]);
  };

  const handleLogin = (email) => {
    setUser(email);
    setIsLoggedIn(true);
    setShowAuthForm(null);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser('');
    setIsLoggedIn(false);
    setActiveTab('dashboard');
    setShowAuthForm(null);
  };

  return (
    <>
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      
      <Container className="py-4">
        {!isLoggedIn ? (
          // Show Login/Register buttons when not logged in
          <Row className="mb-5">
            <Col md={6} className="text-center">
              <h2 className="mb-4">Welcome to Student Portal</h2>
              <p className="mb-4">Please login or register to continue</p>
              <div className="d-flex gap-3 justify-content-center mb-5">
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => setShowAuthForm('login')}
                >
                  Login
                </Button>
                <Button 
                  variant="success" 
                  size="lg"
                  onClick={() => setShowAuthForm('register')}
                >
                  Register
                </Button>
              </div>
            </Col>
          </Row>
        ) : null}

        {!isLoggedIn && showAuthForm === 'login' && (
          <Row className="mb-5">
            <Col md={6} className="mx-auto">
              <Login onLogin={handleLogin} />
            </Col>
          </Row>
        )}

        {!isLoggedIn && showAuthForm === 'register' && (
          <Row className="mb-5">
            <Col md={6} className="mx-auto">
              <Register onLogin={handleLogin} />
            </Col>
          </Row>
        )}

        {isLoggedIn && activeTab === 'dashboard' && (
          <Dashboard user={user} enrolledCourses={enrolledCourses} />
        )}
        
        {isLoggedIn && activeTab === 'courses' && (
          <CourseList enrolledCourses={enrolledCourses} onEnroll={handleEnroll} />
        )}
        
        {isLoggedIn && activeTab === 'enrolled' && (
          <EnrolledCourses enrolledCourses={enrolledCourses} onUnenroll={handleUnenroll} />
        )}
        
        {isLoggedIn && activeTab === 'feedback' && (
          <Feedback enrolledCourses={enrolledCourses} onSubmitFeedback={handleSubmitFeedback} />
        )}
      </Container>
    </>
  );
}

export default App;
