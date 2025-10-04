import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


import Navigation from './components/Navigation';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ReportForm from './pages/ReportForm';
import ReportsList from './pages/ReportsList';
import Analytics from './pages/Analytics';
import Courses from './pages/Courses';
import Ratings from './pages/Ratings';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = () => {
      try {
        const savedUser = localStorage.getItem('user');
        
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        }
      } catch (error) {
        console.log('No saved user found or error parsing');
        
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
      
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading LUCT Reporting System...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
     
        {user && <Navigation user={user} setUser={setUser} />}
        
        <Routes>
         
          <Route 
            path="/login" 
            element={
              user ? <Navigate to="/dashboard" replace /> : <Login setUser={setUser} />
            } 
          />
          
          <Route 
            path="/dashboard" 
            element={
              user ? <Dashboard user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/reports/submit" 
            element={
              user ? <ReportForm user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/reports" 
            element={
              user ? <ReportsList user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/analytics" 
            element={
              user ? <Analytics user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/courses" 
            element={
              user ? <Courses user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/ratings" 
            element={
              user ? <Ratings user={user} /> : <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/" 
            element={
              <Navigate to={user ? "/dashboard" : "/login"} replace />
            } 
          />
          
          <Route 
            path="*" 
            element={
              <div className="container mt-5">
                <div className="alert alert-warning text-center">
                  <h2>404 - Page Not Found</h2>
                  <p>The page you're looking for doesn't exist.</p>
                  <a href="/dashboard" className="btn btn-primary">Go to Dashboard</a>
                </div>
              </div>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

