import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const users = [
        { email: 'lecturer1@luct.ac.ls', password: 'password123', name: 'Mr Thabo', role: 'lecturer' },
        { email: 'prl1@luct.ac.ls', password: 'password123', name: 'Mrs Palesa', role: 'prl' },
        { email: 'pl1@luct.ac.ls', password: 'password123', name: 'Mr Thokoane', role: 'pl' },
        { email: 'student1@luct.ac.ls', password: 'password123', name: 'Ts\'ele', role: 'student' },
        { email: 'lecturer2@luct.ac.ls', password: 'password123', name: 'Mr Tumisang', role: 'lecturer' },
        { email: 'lecturer3@luct.ac.ls', password: 'password123', name: 'Mrs Lerato', role: 'lecturer' }
      ];

      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'demo-token');
        
        setUser(user);
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    const demoCredentials = {
      lecturer: { email: 'lecturer1@luct.ac.ls', password: 'password123' },
      prl: { email: 'prl1@luct.ac.ls', password: 'password123' },
      pl: { email: 'pl1@luct.ac.ls', password: 'password123' },
      student: { email: 'student1@luct.ac.ls', password: 'password123' },
      lecturer2: { email: 'lecturer2@luct.ac.ls', password: 'password123' },
      lecturer3: { email: 'lecturer3@luct.ac.ls', password: 'password123' }
    };
    
    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);
  };

  return (
    <div className="login-container">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="login-card">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h2>🎓 LUCT Login</h2>
                  <p className="text-muted">Sign in to your account</p>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Button 
                    variant="primary" 
                    type="submit" 
                    className="w-100" 
                    disabled={loading}
                  >
                    {loading ? <Spinner animation="border" size="sm" /> : 'Sign In'}
                  </Button>
                </Form>

                
                <div className="mt-4">
                  <p className="text-center text-muted mb-2">Access Your Account:</p>
                  <div className="d-grid gap-2">
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('lecturer')}
                    >
                      👨‍🏫 Mr Thabo (Lecturer)
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('lecturer2')}
                    >
                      👨‍🏫 Mr Tumisang (Lecturer 2)
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('lecturer3')}
                    >
                      👩‍🏫 Mrs Lerato (Lecturer 3)
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('prl')}
                    >
                      👩‍💼 Mrs Palesa (PRL)
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('pl')}
                    >
                      👨‍💼 Mr Thokoane (PL)
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm"
                      onClick={() => handleDemoLogin('student')}
                    >
                      🎓 Ts'ele (Student)
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;