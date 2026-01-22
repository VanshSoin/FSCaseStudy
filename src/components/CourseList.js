import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Card, Button, Chip, Rating, Box, Snackbar, Alert } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { coursesData } from '../data/coursesData';

const CourseList = ({ enrolledCourses, onEnroll }) => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    type: 'success'
  });

  const handleEnroll = (courseId, courseTitle) => {
    if (enrolledCourses.includes(courseId)) {
      setSnackbar({
        open: true,
        message: `You are already enrolled in "${courseTitle}"!`,
        type: 'warning'
      });
      return;
    }

    onEnroll(courseId);
    setSnackbar({
      open: true,
      message: `Successfully enrolled in "${courseTitle}"!`,
      type: 'success'
    });
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <div className="py-4">
      <Container>
        <div className="mb-4">
          <h2 className="mb-2">
            <SchoolIcon style={{ fontSize: '2rem', marginRight: '10px', verticalAlign: 'middle' }} />
            Available Courses
          </h2>
          <p className="text-muted">Explore our collection of courses and enroll today!</p>
        </div>

        <Row>
          {coursesData.map((course) => (
            <Col md={6} lg={4} key={course.id} className="mb-4">
              <Card
                elevation={3}
                className="course-card"
                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              >
                <Box
                  component="img"
                  src={course.image}
                  alt={course.title}
                  sx={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
                <Box sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h5 className="mb-2">{course.title}</h5>
                  
                  <Box className="mb-2">
                    <Rating value={course.rating} readOnly size="small" />
                    <span className="text-muted ms-2" style={{ fontSize: '0.875rem' }}>
                      ({course.rating})
                    </span>
                  </Box>

                  <p className="text-muted mb-2" style={{ fontSize: '0.9rem', flexGrow: 1 }}>
                    {course.description}
                  </p>

                  <Box className="mb-2">
                    <Chip 
                      label={course.level} 
                      size="small" 
                      variant="outlined"
                      color="primary"
                      className="me-2 mb-1"
                    />
                    <Chip 
                      label={`${course.duration}`} 
                      size="small" 
                      variant="outlined"
                      className="mb-1"
                    />
                  </Box>

                  <Box className="mb-2" style={{ fontSize: '0.875rem' }}>
                    <div className="text-muted">
                      <strong>Instructor:</strong> {course.instructor}
                    </div>
                    <div className="text-muted">
                      <strong>Students:</strong> {course.students}
                    </div>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleEnroll(course.id, course.title)}
                    disabled={enrolledCourses.includes(course.id)}
                    sx={{
                      background: enrolledCourses.includes(course.id)
                        ? '#ccc'
                        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      mt: 'auto'
                    }}
                  >
                    {enrolledCourses.includes(course.id) ? 'Already Enrolled' : 'Enroll Now'}
                  </Button>
                </Box>
              </Card>
            </Col>
          ))}
        </Row>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.type}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </div>
  );
};

export default CourseList;
