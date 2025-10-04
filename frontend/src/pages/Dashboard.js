import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();

  if (!user) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <h3>Please log in to access the dashboard</h3>
          <Button onClick={() => navigate('/login')}>Go to Login</Button>
        </div>
      </Container>
    );
  }

  const getRoleDescription = () => {
    switch (user.role) {
      case 'lecturer': return 'Submit and manage your lecture reports';
      case 'prl': return 'Review and provide feedback on reports';
      case 'pl': return 'Oversee courses and program reporting';
      case 'student': return 'View lecture reports and ratings';
      default: return '';
    }
  };

  const getQuickActions = () => {
    const actions = {
      lecturer: [
        { label: '📝 Submit New Report', path: '/reports/submit', variant: 'primary' },
        { label: '📋 View My Reports', path: '/reports', variant: 'outline-primary' }
      ],
      prl: [
        { label: '👁️ Review Reports', path: '/reports', variant: 'primary' },
        { label: '📊 Analytics', path: '/analytics', variant: 'outline-info' }
      ],
      pl: [
        { label: '📚 Manage Courses', path: '/courses', variant: 'primary' },
        { label: '📈 Program Overview', path: '/analytics', variant: 'outline-success' }
      ],
      student: [
        { label: '👀 View Reports', path: '/reports', variant: 'primary' },
        { label: '⭐ Rate Lectures', path: '/ratings', variant: 'outline-warning' }
      ]
    };
    
    return actions[user.role] || [];
  };

  return (
    <Container className="mt-4">
      
      <Row className="mb-4">
        <Col>
          <div className="bg-light p-4 rounded">
            <h1>Welcome back, {user.name}! 👋</h1>
            <p className="lead mb-0">
              <Badge bg="secondary">{user.role.toUpperCase()}</Badge> - {getRoleDescription()}
            </p>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3>5</h3>
              <p className="text-muted mb-0">Total Reports</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3>3</h3>
              <p className="text-muted mb-0">Pending Review</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3>2</h3>
              <p className="text-muted mb-0">Approved</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3>25</h3>
              <p className="text-muted mb-0">Students</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      
      <Row>
        <Col md={8}>
          <Card className="dashboard-card">
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                {getQuickActions().map((action, index) => (
                  <Col md={6} key={index} className="mb-3">
                    <Button 
                      variant={action.variant} 
                      className="w-100"
                      onClick={() => navigate(action.path)}
                    >
                      {action.label}
                    </Button>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="dashboard-card">
            <Card.Header>
              <h5 className="mb-0">Recent Activity</h5>
            </Card.Header>
            <Card.Body>
              <div className="activity-list">
                <div className="activity-item mb-3">
                  <small>📊 Report submitted for Web Development</small>
                  <br />
                  <small className="text-muted">2 hours ago</small>
                </div>
                <div className="activity-item mb-3">
                  <small>✅ Report approved by PRL</small>
                  <br />
                  <small className="text-muted">1 day ago</small>
                </div>
                <div className="activity-item">
                  <small>💬 Feedback added to Database report</small>
                  <br />
                  <small className="text-muted">2 days ago</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    
        
      
    </Container>
  );
};

export default Dashboard;