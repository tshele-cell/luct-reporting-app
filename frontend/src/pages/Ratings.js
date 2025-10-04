import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Table, Badge } from 'react-bootstrap';

const Ratings = ({ user }) => {
  const [ratings, setRatings] = useState([]);
  
  
  const sampleReports = [
    {
      id: 1,
      lecturer_name: 'Mr Thabo',
      course_name: 'Web Application Development',
      topic_taught: 'React Components and Props',
      date: '2024-03-15',
      rating: 0,
      comment: ''
    },
    {
      id: 2,
      lecturer_name: 'Mr Thabo',
      course_name: 'Database Management',
      topic_taught: 'SQL Queries and Joins',
      date: '2024-03-16',
      rating: 0,
      comment: ''
    },
    {
      id: 3,
      lecturer_name: 'Mr Tumisang',
      course_name: 'Mobile Application Development',
      topic_taught: 'React Native Fundamentals',
      date: '2024-03-17',
      rating: 0,
      comment: ''
    },
    {
      id: 4,
      lecturer_name: 'Mrs Lerato',
      course_name: 'Network Security',
      topic_taught: 'Cybersecurity Principles',
      date: '2024-03-18',
      rating: 0,
      comment: ''
    },
    {
      id: 5,
      lecturer_name: 'Mr Thabo',
      course_name: 'Programming Fundamentals',
      topic_taught: 'Python Data Structures',
      date: '2024-03-19',
      rating: 0,
      comment: ''
    },
    {
      id: 6,
      lecturer_name: 'Mr Tumisang',
      course_name: 'Software Engineering',
      topic_taught: 'Agile Methodology',
      date: '2024-03-20',
      rating: 0,
      comment: ''
    }
  ];

  const handleRating = (reportId, newRating) => {
    const updatedReports = sampleReports.map(report => {
      if (report.id === reportId) {
        return { ...report, rating: newRating };
      }
      return report;
    });
    
    setRatings(updatedReports);
    alert(`Rating ${newRating} stars submitted successfully!`);
  };

  const handleCommentChange = (reportId, comment) => {
    const updatedReports = sampleReports.map(report => {
      if (report.id === reportId) {
        return { ...report, comment };
      }
      return report;
    });
    setRatings(updatedReports);
  };

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2>⭐ Rate Lectures</h2>
          <p className="text-muted">Provide feedback on recent lectures - Student: Ts'ele</p>
        </Col>
      </Row>

      <Alert variant="info">
        <strong>Student Rating System:</strong> Rate your lectures to help improve teaching quality. Your feedback is anonymous.
      </Alert>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Available Lectures for Rating (6 Total)</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Lecturer</th>
                    <th>Course</th>
                    <th>Topic</th>
                    <th>Your Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleReports.map(report => (
                    <tr key={report.id}>
                      <td>{new Date(report.date).toLocaleDateString()}</td>
                      <td>{report.lecturer_name}</td>
                      <td>{report.course_name}</td>
                      <td>
                        <small>{report.topic_taught}</small>
                      </td>
                      <td>
                        <Badge bg={report.rating > 0 ? 'success' : 'secondary'}>
                          {report.rating > 0 ? getRatingStars(report.rating) : 'Not Rated'}
                        </Badge>
                      </td>
                      <td>
                        <div className="d-flex gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Button
                              key={star}
                              variant={report.rating >= star ? 'warning' : 'outline-warning'}
                              size="sm"
                              onClick={() => handleRating(report.id, star)}
                              title={`Rate ${star} stars`}
                            >
                              ⭐
                            </Button>
                          ))}
                        </div>
                        <Form.Group>
                          <Form.Control
                            as="textarea"
                            rows={2}
                            placeholder="Add optional comment..."
                            value={report.comment || ''}
                            onChange={(e) => handleCommentChange(report.id, e.target.value)}
                          />
                        </Form.Group>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      
      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">📊 Rating Statistics</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Total Lectures Available:</strong> 6</p>
              <p><strong>Lectures Rated:</strong> {sampleReports.filter(r => r.rating > 0).length}</p>
              <p><strong>Average Rating:</strong> ⭐⭐⭐☆ (3.5/5)</p>
              <p><strong>Favorite Lecturer:</strong> Mr Thabo</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">💡 Rating Guidelines</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>5 Stars:</strong> Excellent - Clear explanations, engaging</p>
              <p><strong>4 Stars:</strong> Very Good - Good content delivery</p>
              <p><strong>3 Stars:</strong> Average - Satisfactory but could improve</p>
              <p><strong>2 Stars:</strong> Needs Improvement - Some issues</p>
              <p><strong>1 Star:</strong> Poor - Significant improvements needed</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Ratings;