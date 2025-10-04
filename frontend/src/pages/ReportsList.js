import React, { useState, useEffect } from 'react';
import { Container, Table, Card, Form, Button, Badge, Row, Col, Modal } from 'react-bootstrap';

const ReportsList = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [prlFeedback, setPrlFeedback] = useState('');
  const [plFeedback, setPlFeedback] = useState('');

  
  console.log('USER OBJECT IN REPORTSLIST:', user);
  console.log('USER ROLE:', user?.role);

  const sampleReports = [
    
    {
      id: 1,
      lecturer_name: 'Mr Thabo',
      class_name: 'IT Year 2 Group A',
      course_name: 'Web Application Development',
      course_code: 'DIWA2110',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-15',
      actual_students_present: 22,
      topic_taught: 'React Components and Props',
      learning_outcomes: 'Students should understand React component structure and props passing',
      recommendations: 'More practical examples needed',
      status: 'submitted'
    },
    {
      id: 2,
      lecturer_name: 'Mr Thabo',
      class_name: 'IT Year 2 Group A',
      course_name: 'Web Application Development',
      course_code: 'DIWA2110',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-18',
      actual_students_present: 20,
      topic_taught: 'React Hooks and State Management',
      learning_outcomes: 'Students should master useState and useEffect hooks',
      recommendations: 'Good student participation',
      status: 'reviewed',
      prl_feedback: 'Excellent coverage of React hooks.'
    },

    {
      id: 3,
      lecturer_name: 'Mr Thabo',
      class_name: 'BIT Year 1 Group B',
      course_name: 'Database Management',
      course_code: 'DIDB2101',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-16',
      actual_students_present: 28,
      topic_taught: 'SQL Queries and Joins',
      learning_outcomes: 'Students should be able to write complex SQL queries with joins',
      recommendations: 'Good student engagement',
      status: 'reviewed',
      prl_feedback: 'Good report. Consider adding more examples.'
    },
    {
      id: 4,
      lecturer_name: 'Mr Thabo',
      class_name: 'BIT Year 1 Group B',
      course_name: 'Database Management',
      course_code: 'DIDB2101',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-19',
      actual_students_present: 25,
      topic_taught: 'Database Normalization',
      learning_outcomes: 'Students should understand 1NF, 2NF, and 3NF normalization',
      recommendations: 'Provide more real-world examples',
      status: 'approved'
    },

    {
      id: 5,
      lecturer_name: 'Mr Tumisang',
      class_name: 'IT Year 3 Group C',
      course_name: 'Mobile Application Development',
      course_code: 'DIMA2105',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-17',
      actual_students_present: 18,
      topic_taught: 'React Native Fundamentals',
      learning_outcomes: 'Students should understand mobile app development basics',
      recommendations: 'Provide more device testing opportunities',
      status: 'approved'
    },
    {
      id: 6,
      lecturer_name: 'Mr Tumisang',
      class_name: 'IT Year 3 Group C',
      course_name: 'Mobile Application Development',
      course_code: 'DIMA2105',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-20',
      actual_students_present: 16,
      topic_taught: 'Mobile UI Design Principles',
      learning_outcomes: 'Students should design responsive mobile interfaces',
      recommendations: 'Excellent practical session',
      status: 'submitted'
    },

    {
      id: 7,
      lecturer_name: 'Mrs Lerato',
      class_name: 'BIT Year 2 Group A',
      course_name: 'Network Security',
      course_code: 'DINS2103',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-18',
      actual_students_present: 25,
      topic_taught: 'Cybersecurity Principles',
      learning_outcomes: 'Students should understand basic cybersecurity concepts',
      recommendations: 'Excellent class participation',
      status: 'submitted'
    },
    {
      id: 8,
      lecturer_name: 'Mrs Lerato',
      class_name: 'BIT Year 2 Group A',
      course_name: 'Network Security',
      course_code: 'DINS2103',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-21',
      actual_students_present: 23,
      topic_taught: 'Firewall Configuration',
      learning_outcomes: 'Students should configure basic firewall rules',
      recommendations: 'Hands-on lab was very effective',
      status: 'reviewed',
      prl_feedback: 'Good practical approach to security.'
    },

    {
      id: 9,
      lecturer_name: 'Mr Thabo',
      class_name: 'IT Year 1 Group D',
      course_name: 'Programming Fundamentals',
      course_code: 'DIPR2102',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-19',
      actual_students_present: 30,
      topic_taught: 'Python Data Structures',
      learning_outcomes: 'Students should master Python lists, dictionaries, and tuples',
      recommendations: 'More coding exercises needed',
      status: 'reviewed'
    },
    {
      id: 10,
      lecturer_name: 'Mr Thabo',
      class_name: 'IT Year 1 Group D',
      course_name: 'Programming Fundamentals',
      course_code: 'DIPR2102',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-22',
      actual_students_present: 28,
      topic_taught: 'Object-Oriented Programming',
      learning_outcomes: 'Students should understand classes, objects, and inheritance',
      recommendations: 'Students are progressing well',
      status: 'approved'
    },

    {
      id: 11,
      lecturer_name: 'Mr Tumisang',
      class_name: 'BIT Year 3 Group B',
      course_name: 'Software Engineering',
      course_code: 'DISE2104',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-20',
      actual_students_present: 20,
      topic_taught: 'Agile Methodology',
      learning_outcomes: 'Students should understand Agile development principles',
      recommendations: 'Good team collaboration',
      status: 'approved'
    },
    {
      id: 12,
      lecturer_name: 'Mr Tumisang',
      class_name: 'BIT Year 3 Group B',
      course_name: 'Software Engineering',
      course_code: 'DISE2104',
      week_of_reporting: 6,
      date_of_lecture: '2024-03-23',
      actual_students_present: 18,
      topic_taught: 'Software Testing Strategies',
      learning_outcomes: 'Students should implement unit tests and integration tests',
      recommendations: 'Focus more on test-driven development',
      status: 'submitted'
    }
  ];

  useEffect(() => {
    setReports(sampleReports);
  }, []);

  const filteredReports = reports.filter(report =>
    report.topic_taught.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.lecturer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.course_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusVariant = (status) => {
    switch (status) {
      case 'submitted': return 'warning';
      case 'reviewed': return 'info';
      case 'approved': return 'success';
      default: return 'secondary';
    }
  };

  const handleViewReport = (report) => {
    console.log('Viewing report:', report.id, 'User role:', user?.role);
    setSelectedReport(report);
    setPrlFeedback('');
    setPlFeedback('');
    setShowModal(true);
  };

  const handleApproveReport = (reportId) => {
    console.log('PL/PRL approving report:', reportId);
    const updatedReports = reports.map(report => 
      report.id === reportId 
        ? { ...report, status: 'approved' }
        : report
    );
    setReports(updatedReports);
    alert(`Report ${reportId} approved successfully!`);
  };

  const handleReturnReport = (reportId) => {
    console.log('PL/PRL returning report:', reportId);
    const updatedReports = reports.map(report => 
      report.id === reportId 
        ? { ...report, status: 'submitted', prl_feedback: null }
        : report
    );
    setReports(updatedReports);
    alert(`Report ${reportId} returned for revision!`);
  };

  const handleDeleteReport = (reportId) => {
    console.log('PL deleting report:', reportId);
    if (window.confirm('Are you sure you want to delete this report?')) {
      const updatedReports = reports.filter(report => report.id !== reportId);
      setReports(updatedReports);
      alert(`Report ${reportId} deleted successfully!`);
    }
  };

  const handleAddPRLFeedback = () => {
    if (prlFeedback.trim() && selectedReport) {
      console.log('PRL adding feedback to report:', selectedReport.id);
      const updatedReports = reports.map(report => 
        report.id === selectedReport.id 
          ? { ...report, prl_feedback: prlFeedback, status: 'reviewed' }
          : report
      );
      setReports(updatedReports);
      setPrlFeedback('');
      setShowModal(false);
      alert('PRL Feedback added successfully!');
    }
  };

  const handleAddPLFeedback = () => {
    if (plFeedback.trim() && selectedReport) {
      console.log('PL adding feedback to report:', selectedReport.id);
      const updatedReports = reports.map(report => 
        report.id === selectedReport.id 
          ? { ...report, pl_feedback: plFeedback, status: 'approved' }
          : report
      );
      setReports(updatedReports);
      setPlFeedback('');
      setShowModal(false);
      alert('PL Feedback added and report approved!');
    }
  };

  const userRole = user?.role || '';
  const isPRL = userRole === 'prl';
  const isPL = userRole === 'pl';
  const canManageReports = isPRL || isPL;
  const canDeleteReports = isPL;

  console.log('Role check - isPRL:', isPRL, 'isPL:', isPL, 'canManage:', canManageReports);

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2>📋 Reports</h2>
          <p className="text-muted">
            View and manage lecture reports - Showing {reports.length} total reports
            {user && ` - Logged in as ${user.name} (${user.role.toUpperCase()})`}
          </p>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Header>
          <Row className="align-items-center">
            <Col md={12}>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder="Search by topic, course, lecturer, class, or course code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>
        </Card.Header>
        
        <Card.Body>
          <Table responsive striped hover>
            <thead>
              <tr>
                <th>Week</th>
                <th>Date</th>
                <th>Lecturer</th>
                <th>Class</th>
                <th>Course</th>
                <th>Code</th>
                <th>Students</th>
                <th>Topic</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map(report => (
                <tr key={report.id}>
                  <td>Week {report.week_of_reporting}</td>
                  <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                  <td>{report.lecturer_name}</td>
                  <td>{report.class_name}</td>
                  <td>
                    <small>{report.course_name}</small>
                  </td>
                  <td>
                    <Badge bg="secondary">{report.course_code}</Badge>
                  </td>
                  <td>{report.actual_students_present}</td>
                  <td>
                    <small>{report.topic_taught.substring(0, 40)}...</small>
                  </td>
                  <td>
                    <Badge bg={getStatusVariant(report.status)}>
                      {report.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-1 flex-wrap">
                      
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => handleViewReport(report)}
                        title="View Report Details"
                      >
                        👁️ View
                      </Button>
                      
                      {isPRL && report.status === 'submitted' && (
                        <>
                          <Button 
                            variant="outline-success" 
                            size="sm"
                            onClick={() => handleApproveReport(report.id)}
                            title="Approve Report"
                          >
                            ✓ Approve
                          </Button>
                          <Button 
                            variant="outline-warning" 
                            size="sm"
                            onClick={() => handleReturnReport(report.id)}
                            title="Return for Revision"
                          >
                            ↩️ Return
                          </Button>
                        </>
                      )}
                      
                      {isPL && (
                        <>
                          {report.status !== 'approved' && (
                            <Button 
                              variant="outline-success" 
                              size="sm"
                              onClick={() => handleApproveReport(report.id)}
                              title="Approve Report"
                            >
                              ✓ Approve
                            </Button>
                          )}
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => handleDeleteReport(report.id)}
                            title="Delete Report"
                          >
                            🗑️ Delete
                          </Button>
                          {report.status !== 'approved' && (
                            <Button 
                              variant="outline-warning" 
                              size="sm"
                              onClick={() => handleReturnReport(report.id)}
                              title="Return for Revision"
                            >
                              ↩️ Return
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          
          {filteredReports.length === 0 && (
            <div className="text-center py-4">
              <p className="text-muted">No reports found</p>
            </div>
          )}
          
          <div className="mt-3">
            <small className="text-muted">
              Showing {filteredReports.length} of {reports.length} reports across 6 courses
            </small>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            Report Details - {selectedReport?.course_code} 
            {selectedReport && (
              <Badge bg={getStatusVariant(selectedReport.status)} className="ms-2">
                {selectedReport.status.toUpperCase()}
              </Badge>
            )}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedReport && (
            <div>
              <h5>{selectedReport.course_name} - {selectedReport.class_name}</h5>
              <p><strong>Lecturer:</strong> {selectedReport.lecturer_name}</p>
              <p><strong>Date:</strong> {new Date(selectedReport.date_of_lecture).toLocaleDateString()}</p>
              <p><strong>Week:</strong> {selectedReport.week_of_reporting}</p>
              <p><strong>Students Present:</strong> {selectedReport.actual_students_present}</p>
              
              <h6>Topic Taught:</h6>
              <p>{selectedReport.topic_taught}</p>
              
              <h6>Learning Outcomes:</h6>
              <p>{selectedReport.learning_outcomes}</p>
              
              <h6>Recommendations:</h6>
              <p>{selectedReport.recommendations || 'None provided'}</p>
              
              {selectedReport.prl_feedback && (
                <>
                  <h6>PRL Feedback:</h6>
                  <p className="text-info">{selectedReport.prl_feedback}</p>
                </>
              )}
              
              {selectedReport.pl_feedback && (
                <>
                  <h6>PL Feedback:</h6>
                  <p className="text-success">{selectedReport.pl_feedback}</p>
                </>
              )}
              
              {isPRL && selectedReport.status === 'submitted' && (
                <div className="mt-3 p-3 border rounded">
                  <h6>Add PRL Feedback:</h6>
                  <Form.Group>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Enter your feedback as PRL..."
                      value={prlFeedback}
                      onChange={(e) => setPrlFeedback(e.target.value)}
                    />
                  </Form.Group>
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="mt-2"
                    onClick={handleAddPRLFeedback}
                  >
                    Submit PRL Feedback
                  </Button>
                </div>
              )}
              
              {isPL && selectedReport.status !== 'approved' && (
                <div className="mt-3 p-3 border rounded">
                  <h6>Add PL Feedback and Approve:</h6>
                  <Form.Group>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Enter your feedback as Program Leader..."
                      value={plFeedback}
                      onChange={(e) => setPlFeedback(e.target.value)}
                    />
                  </Form.Group>
                  <Button 
                    variant="success" 
                    size="sm" 
                    className="mt-2"
                    onClick={handleAddPLFeedback}
                  >
                    Approve with PL Feedback
                  </Button>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ReportsList;