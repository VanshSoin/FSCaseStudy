import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { TextField } from '@mui/material';
import '../styles/AuthStyles.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    onLogin(email);
  };

  return (
    <div>
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Email Address</Form.Label>
          <TextField
            fullWidth
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            variant="outlined"
            size="small"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <TextField
            fullWidth
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            variant="outlined"
            size="small"
          />
        </Form.Group>

        <Button 
          variant="primary" 
          type="submit" 
          className="w-100 btn-primary-custom"
        >
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;
