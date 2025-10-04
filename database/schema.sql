-- Create database for LUCT Reporting Application
CREATE DATABASE IF NOT EXISTS luct_reporting_app;
USE luct_reporting_app;

-- Users table for all roles (Student, Lecturer, PRL, PL)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'lecturer', 'prl', 'pl') NOT NULL,
    name VARCHAR(255) NOT NULL,
    faculty VARCHAR(255) DEFAULT 'Faculty of Information Communication Technology',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(50) UNIQUE NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    assigned_lecturer_id INT,
    program_leader_id INT,
    total_students INT DEFAULT 0,
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_lecturer_id) REFERENCES users(id),
    FOREIGN KEY (program_leader_id) REFERENCES users(id)
);

-- Classes table
CREATE TABLE classes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    class_name VARCHAR(255) NOT NULL,
    course_id INT,
    total_students INT DEFAULT 0,
    venue VARCHAR(255),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Reports table (Main reporting functionality)
CREATE TABLE reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    lecturer_id INT NOT NULL,
    class_id INT NOT NULL,
    week_of_reporting INT NOT NULL,
    date_of_lecture DATE NOT NULL,
    actual_students_present INT NOT NULL,
    scheduled_lecture_time TIME NOT NULL,
    topic_taught TEXT NOT NULL,
    learning_outcomes TEXT NOT NULL,
    recommendations TEXT,
    prl_feedback TEXT,
    pl_feedback TEXT,
    status ENUM('submitted', 'reviewed', 'approved') DEFAULT 'submitted',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lecturer_id) REFERENCES users(id),
    FOREIGN KEY (class_id) REFERENCES classes(id)
);

-- Ratings table
CREATE TABLE ratings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    report_id INT,
    rated_by_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (report_id) REFERENCES reports(id),
    FOREIGN KEY (rated_by_id) REFERENCES users(id)
);

-- Students table (for course enrollment)
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    course_id INT,
    status ENUM('Enrolled', 'Graduated', 'Withdrawn') DEFAULT 'Enrolled',
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Insert sample users with your specified names
INSERT INTO users (email, password, role, name, faculty) VALUES
('lecturer1@luct.ac.ls', 'password123', 'lecturer', 'Mr Thabo', 'Faculty of Information Communication Technology'),
('lecturer2@luct.ac.ls', 'password123', 'lecturer', 'Mr Tumisang', 'Faculty of Information Communication Technology'),
('lecturer3@luct.ac.ls', 'password123', 'lecturer', 'Mrs Lerato', 'Faculty of Information Communication Technology'),
('prl1@luct.ac.ls', 'password123', 'prl', 'Mrs Palesa', 'Faculty of Information Communication Technology'),
('pl1@luct.ac.ls', 'password123', 'pl', 'Mr Thokoane', 'Faculty of Information Communication Technology'),
('student1@luct.ac.ls', 'password123', 'student', 'Ts''ele', 'Faculty of Information Communication Technology');

-- Insert sample courses with your specified lecturers
INSERT INTO courses (course_code, course_name, assigned_lecturer_id, program_leader_id, total_students, status) VALUES
('DIWA2110', 'Web Application Development', 1, 5, 25, 'Active'),
('DIDB2101', 'Database Management', 1, 5, 30, 'Active'),
('DIMA2105', 'Mobile Application Development', 2, 5, 18, 'Active'),
('DINS2103', 'Network Security', 3, 5, 22, 'Active'),
('DIPR2102', 'Programming Fundamentals', 1, 5, 35, 'Active'),
('DISE2104', 'Software Engineering', 2, 5, 20, 'Active');

-- Insert sample classes
INSERT INTO classes (class_name, course_id, total_students, venue) VALUES
('IT Year 2 Group A', 1, 25, 'Room 101'),
('BIT Year 1 Group B', 2, 30, 'Room 202'),
('IT Year 3 Group C', 3, 18, 'Room 103'),
('BIT Year 2 Group A', 4, 22, 'Room 204'),
('IT Year 1 Group D', 5, 35, 'Room 105'),
('BIT Year 3 Group B', 6, 20, 'Room 206');

-- Insert sample reports (12 reports across all 6 courses)
INSERT INTO reports (lecturer_id, class_id, week_of_reporting, date_of_lecture, actual_students_present, scheduled_lecture_time, topic_taught, learning_outcomes, recommendations, status, prl_feedback) VALUES
-- Web Application Development - Mr Thabo
(1, 1, 6, '2024-03-15', 22, '09:00:00', 'React Components and Props', 'Students should understand React component structure and props passing', 'More practical examples needed', 'submitted', NULL),
(1, 1, 6, '2024-03-18', 20, '09:00:00', 'React Hooks and State Management', 'Students should master useState and useEffect hooks', 'Good student participation', 'reviewed', 'Excellent coverage of React hooks.'),

-- Database Management - Mr Thabo
(1, 2, 6, '2024-03-16', 28, '11:00:00', 'SQL Queries and Joins', 'Students should be able to write complex SQL queries with joins', 'Good student engagement', 'reviewed', 'Good report. Consider adding more examples.'),
(1, 2, 6, '2024-03-19', 25, '11:00:00', 'Database Normalization', 'Students should understand 1NF, 2NF, and 3NF normalization', 'Provide more real-world examples', 'approved', NULL),

-- Mobile Application Development - Mr Tumisang
(2, 3, 6, '2024-03-17', 18, '14:00:00', 'React Native Fundamentals', 'Students should understand mobile app development basics', 'Provide more device testing opportunities', 'approved', NULL),
(2, 3, 6, '2024-03-20', 16, '14:00:00', 'Mobile UI Design Principles', 'Students should design responsive mobile interfaces', 'Excellent practical session', 'submitted', NULL),

-- Network Security - Mrs Lerato
(3, 4, 6, '2024-03-18', 25, '10:00:00', 'Cybersecurity Principles', 'Students should understand basic cybersecurity concepts', 'Excellent class participation', 'submitted', NULL),
(3, 4, 6, '2024-03-21', 23, '10:00:00', 'Firewall Configuration', 'Students should configure basic firewall rules', 'Hands-on lab was very effective', 'reviewed', 'Good practical approach to security.'),

-- Programming Fundamentals - Mr Thabo
(1, 5, 6, '2024-03-19', 30, '08:00:00', 'Python Data Structures', 'Students should master Python lists, dictionaries, and tuples', 'More coding exercises needed', 'reviewed', NULL),
(1, 5, 6, '2024-03-22', 28, '08:00:00', 'Object-Oriented Programming', 'Students should understand classes, objects, and inheritance', 'Students are progressing well', 'approved', NULL),

-- Software Engineering - Mr Tumisang
(2, 6, 6, '2024-03-20', 20, '13:00:00', 'Agile Methodology', 'Students should understand Agile development principles', 'Good team collaboration', 'approved', NULL),
(2, 6, 6, '2024-03-23', 18, '13:00:00', 'Software Testing Strategies', 'Students should implement unit tests and integration tests', 'Focus more on test-driven development', 'submitted', NULL);

-- Insert sample students
INSERT INTO students (student_id, name, email, course_id, status) VALUES
('ST001', 'Ts''ele', 'tsele@student.luct.ac.ls', 1, 'Enrolled');



