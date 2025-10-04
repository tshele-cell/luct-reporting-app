import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Alert } from 'react-bootstrap';

const Courses = ({ user }) => {
  const [courses, setCourses] = useState([
    { id: 1, code: 'DIWA2110', name: 'Web Application Development', lecturer: 'Mr Thabo', students: 25, status: 'Active' },
    { id: 2, code: 'DIDB2101', name: 'Database Management', lecturer: 'Mr Thabo', students: 30, status: 'Active' },
    { id: 3, code: 'DIMA2105', name: 'Mobile Application Development', lecturer: 'Mr Tumisang', students: 18, status: 'Active' },
    { id: 4, code: 'DINS2103', name: 'Network Security', lecturer: 'Mrs Lerato', students: 22, status: 'Active' },
    { id: 5, code: 'DIPR2102', name: 'Programming Fundamentals', lecturer: 'Mr Thabo', students: 35, status: 'Active' },
    { id: 6, code: 'DISE2104', name: 'Software Engineering', lecturer: 'Mr Tumisang', students: 20, status: 'Active' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [newCourse, setNewCourse] = useState({ code: '', name: '', lecturer: '', students: '' });

  const sampleStudents = [
    { id: 1, name: 'Ts ele', studentId: 'ST001', email: 'tsele@student.luct.ac.ls' },
    { id: 2, name: 'Lerato Moloi', studentId: 'ST002', email: 'lerato.moloi@student.luct.ac.ls' },
    { id: 3, name: 'Thabo Mokoena', studentId: 'ST003', email: 'thabo.mokoena@student.luct.ac.ls' },
    { id: 4, name: 'Palesa Nkosi', studentId: 'ST004', email: 'palesa.nkosi@student.luct.ac.ls' },
    { id: 5, name: 'Tumisang van der Merwe', studentId: 'ST005', email: 'tumisang.vdm@student.luct.ac.ls' }
  ];

  const lecturers = ['Mr Thabo', 'Mr Tumisang', 'Mrs Lerato'];

  const handleAddCourse = () => {
    if (newCourse.code && newCourse.name && newCourse.lecturer) {
      const course = {
        id: courses.length + 1,
        code: newCourse.code,
        name: newCourse.name,
        lecturer: newCourse.lecturer,
        students: parseInt(newCourse.students) || 0,
        status: 'Active'
      };
      setCourses([...courses, course]);
      setNewCourse({ code: '', name: '', lecturer: '', students: '' });
      setShowAddModal(false);
      alert('Course added successfully!');
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleEditCourse = (course) => {
    setSelectedCourse(course);
    setNewCourse({
      code: course.code,
      name: course.name,
      lecturer: course.lecturer,
      students: course.students.toString()
    });
    setShowEditModal(true);
  };

  const handleUpdateCourse = () => {
    if (selectedCourse && newCourse.code && newCourse.name && newCourse.lecturer) {
      const updatedCourses = courses.map(course =>
        course.id === selectedCourse.id
          ? {
              ...course,
              code: newCourse.code,
              name: newCourse.name,
              lecturer: newCourse.lecturer,
              students: parseInt(newCourse.students) || 0
            }
          : course
      );
      setCourses(updatedCourses);
      setShowEditModal(false);
      setSelectedCourse(null);
      setNewCourse({ code: '', name: '', lecturer: '', students: '' });
      alert('Course updated successfully!');
    }
  };

  const handleRemoveCourse = (courseId) => {
    if (window.confirm('Are you sure you want to remove this course?')) {
      const updatedCourses = courses.filter(course => course.id !== courseId);
      setCourses(updatedCourses);
      alert('Course removed successfully!');
    }
  };

  const handleViewStudents = (course) => {
    setSelectedCourse(course);
    setShowStudentsModal(true);
  };

  const isPL = user?.role === 'pl';

  if (!isPL) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">
          <h4>Access Restricted</h4>
          <p>Only Program Leaders (PL) can manage courses.</p>
          <p>Current user: {user?.name} ({user?.role})</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2>📚 Course Management</h2>
          <p className="text-muted">Manage courses and assignments - Program Leader: {user?.name}</p>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            + Add Course
          </Button>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5 className="mb-0">Current Courses ({courses.length} Total)</h5>
        </Card.Header>
        <Card.Body>
          <Table striped responsive>
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Assigned Lecturer</th>
                <th>Students</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.id}>
                  <td><strong>{course.code}</strong></td>
                  <td>{course.name}</td>
                  <td>{course.lecturer}</td>
                  <td>{course.students}</td>
                  <td>
                    <span className="badge bg-success">{course.status}</span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => handleEditCourse(course)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="outline-info" 
                        size="sm"
                        onClick={() => handleViewStudents(course)}
                      >
                        Students
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => handleRemoveCourse(course.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      
      <Row className="mt-4">
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <h4>{courses.length}</h4>
              <p>Total Courses</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <h4>{new Set(courses.map(c => c.lecturer)).size}</h4>
              <p>Active Lecturers</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <h4>{courses.reduce((sum, course) => sum + course.students, 0)}</h4>
              <p>Total Students</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Course</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Course Code *</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., DIWA2110"
                value={newCourse.code}
                onChange={(e) => setNewCourse({...newCourse, code: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course Name *</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Web Application Development"
                value={newCourse.name}
                onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Assigned Lecturer *</Form.Label>
              <Form.Select
                value={newCourse.lecturer}
                onChange={(e) => setNewCourse({...newCourse, lecturer: e.target.value})}
              >
                <option value="">Select Lecturer</option>
                {lecturers.map(lecturer => (
                  <option key={lecturer} value={lecturer}>{lecturer}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Number of Students</Form.Label>
              <Form.Control
                type="number"
                placeholder="e.g., 25"
                value={newCourse.students}
                onChange={(e) => setNewCourse({...newCourse, students: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddCourse}>
            Add Course
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Course</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Course Code *</Form.Label>
              <Form.Control
                type="text"
                value={newCourse.code}
                onChange={(e) => setNewCourse({...newCourse, code: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course Name *</Form.Label>
              <Form.Control
                type="text"
                value={newCourse.name}
                onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Assigned Lecturer *</Form.Label>
              <Form.Select
                value={newCourse.lecturer}
                onChange={(e) => setNewCourse({...newCourse, lecturer: e.target.value})}
              >
                <option value="">Select Lecturer</option>
                {lecturers.map(lecturer => (
                  <option key={lecturer} value={lecturer}>{lecturer}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Number of Students</Form.Label>
              <Form.Control
                type="number"
                value={newCourse.students}
                onChange={(e) => setNewCourse({...newCourse, students: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdateCourse}>
            Update Course
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showStudentsModal} onHide={() => setShowStudentsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Students - {selectedCourse?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table striped>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td><span className="badge bg-success">Enrolled</span></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStudentsModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Courses;