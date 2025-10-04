import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Row, Col, Card } from 'react-bootstrap';

const ReportForm = ({ user }) => {
  const [formData, setFormData] = useState({
    class_id: '',
    week_of_reporting: '',
    date_of_lecture: '',
    actual_students_present: '',
    scheduled_lecture_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });
  
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState('');

  const sampleClasses = [
    { id: 1, class_name: 'IT Year 2 Group A', course_name: 'Web Application Development', lecturer: 'Mr Thabo' },
    { id: 2, class_name: 'BIT Year 1 Group B', course_name: 'Database Management', lecturer: 'Mr Thabo' },
    { id: 3, class_name: 'IT Year 3 Group C', course_name: 'Mobile Application Development', lecturer: 'Mr Tumisang' },
    { id: 4, class_name: 'BIT Year 2 Group A', course_name: 'Network Security', lecturer: 'Mrs Lerato' },
    { id: 5, class_name: 'IT Year 1 Group D', course_name: 'Programming Fundamentals', lecturer: 'Mr Thabo' },
    { id: 6, class_name: 'BIT Year 3 Group B', course_name: 'Software Engineering', lecturer: 'Mr Tumisang' }
  ];

  useEffect(() => {
    
    setClasses(sampleClasses);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setMessage('Report submitted successfully!');
      
      setFormData({
        class_id: '',
        week_of_reporting: '',
        date_of_lecture: '',
        actual_students_present: '',
        scheduled_lecture_time: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: ''
      });
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error submitting report');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getCurrentLecturerClasses = () => {
    if (!user) return [];
    return sampleClasses.filter(cls => cls.lecturer === user.name);
  };

  if (!user || user.role !== 'lecturer') {
    return (
      <Container className="mt-4">
        <Alert variant="warning">
          Only lecturers can submit reports.
        </Alert>
      </Container>
    );
  }

  const lecturerClasses = getCurrentLecturerClasses();

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={10}>
          <Card className="shadow-sm">
            <Card.Header>
              <h3 className="mb-0">📊 Lecturer Reporting Form</h3>
              <small className="text-muted">Faculty of Information Communication Technology - {user.name}</small>
            </Card.Header>
            <Card.Body>
              {message && (
                <Alert variant="success" className="mb-4">
                  {message}
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Class Name *</Form.Label>
                      <Form.Select 
                        name="class_id" 
                        value={formData.class_id} 
                        onChange={handleChange} 
                        required
                      >
                        <option value="">Select Class</option>
                        {lecturerClasses.map(cls => (
                          <option key={cls.id} value={cls.id}>
                            {cls.class_name} - {cls.course_name}
                          </option>
                        ))}
                      </Form.Select>
                      <Form.Text className="text-muted">
                        Showing classes assigned to {user.name}
                      </Form.Text>
                    </Form.Group>
                  </Col>
                  
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Week of Reporting *</Form.Label>
                      <Form.Control 
                        type="number" 
                        name="week_of_reporting" 
                        value={formData.week_of_reporting} 
                        onChange={handleChange} 
                        min="1"
                        max="52"
                        required 
                      />
                    </Form.Group>
                  </Col>
                  
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date of Lecture *</Form.Label>
                      <Form.Control 
                        type="date" 
                        name="date_of_lecture" 
                        value={formData.date_of_lecture} 
                        onChange={handleChange} 
                        required 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Actual Number of Students Present *</Form.Label>
                      <Form.Control 
                        type="number" 
                        name="actual_students_present" 
                        value={formData.actual_students_present} 
                        onChange={handleChange} 
                        min="1"
                        required 
                      />
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Scheduled Lecture Time *</Form.Label>
                      <Form.Control 
                        type="time" 
                        name="scheduled_lecture_time" 
                        value={formData.scheduled_lecture_time} 
                        onChange={handleChange} 
                        required 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Topic Taught *</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={3} 
                    name="topic_taught" 
                    value={formData.topic_taught} 
                    onChange={handleChange} 
                    placeholder="Describe the topic covered in this lecture..."
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Learning Outcomes *</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={3} 
                    name="learning_outcomes" 
                    value={formData.learning_outcomes} 
                    onChange={handleChange} 
                    placeholder="What should students be able to do after this lecture?"
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Lecturer's Recommendations</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={3} 
                    name="recommendations" 
                    value={formData.recommendations} 
                    onChange={handleChange} 
                    placeholder="Any recommendations for improvement..."
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit" size="lg">
                    Submit Report
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ReportForm;