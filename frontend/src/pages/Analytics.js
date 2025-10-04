import React from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';

const Analytics = ({ user }) => {
  
  const analyticsData = {
    totalReports: 15,
    pendingReview: 3,
    approved: 10,
    averageAttendance: 85,
    popularTopics: [
      { topic: 'React Components', count: 5 },
      { topic: 'Database Design', count: 4 },
      { topic: 'API Development', count: 3 }
    ]
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2>📈 Analytics Dashboard</h2>
          <p className="text-muted">Performance metrics and insights</p>
        </Col>
      </Row>

      
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3>{analyticsData.totalReports}</h3>
              <p className="text-muted">Total Reports</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3>{analyticsData.pendingReview}</h3>
              <p className="text-muted">Pending Review</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3>{analyticsData.approved}</h3>
              <p className="text-muted">Approved</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3>{analyticsData.averageAttendance}%</h3>
              <p className="text-muted">Avg Attendance</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      
      <Row>
        <Col md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">📊 Popular Topics</h5>
            </Card.Header>
            <Card.Body>
              <Table striped>
                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Reports</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.popularTopics.map((item, index) => (
                    <tr key={index}>
                      <td>{item.topic}</td>
                      <td>{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">🎯 Performance Metrics</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Submission Rate:</strong> 92%</p>
              <p><strong>Average Review Time:</strong> 2.3 days</p>
              <p><strong>Faculty Performance:</strong> Excellent</p>
              <p><strong>Student Engagement:</strong> High</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Analytics;