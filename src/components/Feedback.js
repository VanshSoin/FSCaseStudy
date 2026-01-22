import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import {
  TextField,
  Button,
  Box,
  Paper,
  Rating,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import FeedbackIcon from '@mui/icons-material/Feedback';
import { coursesData } from '../data/coursesData';

const Feedback = ({ enrolledCourses, onSubmitFeedback }) => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    type: 'success'
  });

  const enrolledCoursesData = coursesData.filter(course =>
    enrolledCourses.includes(course.id)
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedCourse) {
      setSnackbar({
        open: true,
        message: 'Please select a course',
        type: 'warning'
      });
      return;
    }

    if (!comments.trim()) {
      setSnackbar({
        open: true,
        message: 'Please provide your feedback',
        type: 'warning'
      });
      return;
    }

    const feedback = {
      id: Date.now(),
      courseId: parseInt(selectedCourse),
      courseName: coursesData.find(c => c.id === parseInt(selectedCourse))?.title,
      rating,
      comments,
      date: new Date().toLocaleDateString()
    };

    onSubmitFeedback(feedback);

    setSelectedCourse('');
    setRating(5);
    setComments('');

    setSnackbar({
      open: true,
      message: 'Thank you for your feedback!',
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
            <FeedbackIcon style={{ fontSize: '2rem', marginRight: '10px', verticalAlign: 'middle' }} />
            Course Feedback
          </h2>
          <p className="text-muted">Share your experience and help us improve</p>
        </div>

        {enrolledCoursesData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💭</div>
            <h5>No Courses to Provide Feedback</h5>
            <p>Enroll in a course first to provide feedback.</p>
          </div>
        ) : (
          <Paper elevation={3} className="feedback-container">
            <form onSubmit={handleSubmit}>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="course-select-label">Select Course</InputLabel>
                <Select
                  labelId="course-select-label"
                  id="course-select"
                  value={selectedCourse}
                  label="Select Course"
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <MenuItem value="">Choose a course...</MenuItem>
                  {enrolledCoursesData.map((course) => (
                    <MenuItem key={course.id} value={course.id}>
                      {course.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box sx={{ mb: 3 }}>
                <label className="form-label">
                  <strong>Course Rating</strong>
                </label>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Rating
                    value={rating}
                    onChange={(event, newValue) => setRating(newValue)}
                    size="large"
                  />
                  <span className="ms-3 text-muted">{rating} out of 5</span>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <label className="form-label">
                  <strong>Your Feedback</strong>
                </label>
                <TextField
                  fullWidth
                  multiline
                  rows={5}
                  placeholder="Share your experience, what you learned, and suggestions for improvement..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  variant="outlined"
                  maxRows={7}
                />
                <small className="text-muted d-block mt-2">
                  {comments.length} characters
                </small>
              </Box>

              <Button
                variant="contained"
                fullWidth
                type="submit"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                Submit Feedback
              </Button>
            </form>
          </Paper>
        )}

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

export default Feedback;
