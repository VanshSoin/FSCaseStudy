import React from 'react';
import { Container } from 'react-bootstrap';
import { Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { coursesData } from '../data/coursesData';

const Dashboard = ({ user, enrolledCourses }) => {
  const totalEnrolled = enrolledCourses.length;
  const totalCourses = coursesData.length;
  const enrollmentProgress = Math.round((totalEnrolled / totalCourses) * 100);

  return (
    <div className="py-4">
      <Container>
        <div className="mb-4">
          <h2 className="mb-2">
            <DashboardIcon style={{ fontSize: '2rem', marginRight: '10px', verticalAlign: 'middle' }} />
            Welcome, {user}!
          </h2>
          <p className="text-muted">Here's your learning journey overview</p>
        </div>

        <div className="row mb-4">
          <div className="col-md-6 col-lg-3 mb-3">
            <Box
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                p: 3,
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)'
                }
              }}
            >
              <h5 className="mb-1" style={{ color: 'white' }}>Enrolled Courses</h5>
              <h2 style={{ color: 'white', margin: 0 }}>{totalEnrolled}</h2>
              <small>out of {totalCourses} available</small>
            </Box>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <Box
              sx={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                p: 3,
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)'
                }
              }}
            >
              <h5 className="mb-1" style={{ color: 'white' }}>Progress</h5>
              <h2 style={{ color: 'white', margin: 0 }}>{enrollmentProgress}%</h2>
              <small>Course Collection</small>
            </Box>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <Box
              sx={{
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
                p: 3,
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)'
                }
              }}
            >
              <h5 className="mb-1" style={{ color: 'white' }}>Feedback</h5>
              <h2 style={{ color: 'white', margin: 0 }}>Active</h2>
              <small>Share your thoughts</small>
            </Box>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <Box
              sx={{
                background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                color: 'white',
                p: 3,
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)'
                }
              }}
            >
              <h5 className="mb-1" style={{ color: 'white' }}>Available</h5>
              <h2 style={{ color: 'white', margin: 0 }}>{totalCourses - totalEnrolled}</h2>
              <small>More courses to explore</small>
            </Box>
          </div>
        </div>

        <Box sx={{ backgroundColor: '#fff', p: 3, borderRadius: '8px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
          <h5 className="mb-3">Quick Tips</h5>
          <ul>
            <li>Explore all available courses and enroll in topics that interest you</li>
            <li>Keep track of your enrolled courses and manage them from the dashboard</li>
            <li>Share your valuable feedback to help us improve course quality</li>
            <li>Learn at your own pace and progress through the available courses</li>
          </ul>
        </Box>
      </Container>
    </div>
  );
};

export default Dashboard;
