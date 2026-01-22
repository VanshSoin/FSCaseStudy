import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Card, Button, Rating, Box } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { coursesData } from '../data/coursesData';

const EnrolledCourses = ({ enrolledCourses, onUnenroll }) => {
  const enrolledCoursesData = coursesData.filter(course =>
    enrolledCourses.includes(course.id)
  );

  return (
    <div className="py-4">
      <Container>
        <div className="mb-4">
          <h2 className="mb-2">
            <SchoolIcon style={{ fontSize: '2rem', marginRight: '10px', verticalAlign: 'middle' }} />
            My Enrolled Courses
          </h2>
          <p className="text-muted">Manage your course enrollments</p>
        </div>

        {enrolledCoursesData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📚</div>
            <h5>No Enrolled Courses Yet</h5>
            <p>You haven't enrolled in any courses. Start by exploring our courses!</p>
          </div>
        ) : (
          <Row>
            {enrolledCoursesData.map((course) => (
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

                    <Box className="mb-2" style={{ fontSize: '0.875rem' }}>
                      <div className="text-muted">
                        <strong>Instructor:</strong> {course.instructor}
                      </div>
                      <div className="text-muted">
                        <strong>Duration:</strong> {course.duration}
                      </div>
                      <div className="text-muted">
                        <strong>Level:</strong> {course.level}
                      </div>
                    </Box>

                    <Button
                      variant="outlined"
                      color="error"
                      fullWidth
                      onClick={() => onUnenroll(course.id)}
                      sx={{ mt: 'auto' }}
                    >
                      Unenroll
                    </Button>
                  </Box>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default EnrolledCourses;
