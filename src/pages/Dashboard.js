import React from 'react';

import { Link } from 'react-router-dom';

function Dashboard() {

  return (

    <div
      style={{
        display: 'flex',
        fontFamily: 'Arial'
      }}
    >

      {/* Sidebar */}

      <div
        style={{
          width: '260px',
          background: '#0f172a',
          color: 'white',
          height: '100vh',
          padding: '20px'
        }}
      >

        <h2>College CMS</h2>

        <hr />

        <p><Link to="/dashboard" style={{ color: 'white' }}>Dashboard</Link></p>

        <p><Link to="/students" style={{ color: 'white' }}>Students</Link></p>

        <p><Link to="/teachers" style={{ color: 'white' }}>Teachers</Link></p>

        <p><Link to="/attendance" style={{ color: 'white' }}>Attendance</Link></p>

        <p><Link to="/library" style={{ color: 'white' }}>Library</Link></p>

        <p><Link to="/fees" style={{ color: 'white' }}>Fees</Link></p>

        <p><Link to="/exams" style={{ color: 'white' }}>Exams</Link></p>

        <p><Link to="/results" style={{ color: 'white' }}>Results</Link></p>

        <p><Link to="/settings" style={{ color: 'white' }}>Settings</Link></p>

      </div>

      {/* Main Content */}

      <div
        style={{
          flex: 1,
          padding: '30px',
          background: '#f1f5f9'
        }}
      >

        <h1>Admin Dashboard</h1>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            marginTop: '20px'
          }}
        >

          <div
            style={{
              background: 'white',
              padding: '20px',
              width: '220px',
              borderRadius: '10px'
            }}
          >
            <h2>1200</h2>
            <p>Total Students</p>
          </div>

          <div
            style={{
              background: 'white',
              padding: '20px',
              width: '220px',
              borderRadius: '10px'
            }}
          >
            <h2>75</h2>
            <p>Total Teachers</p>
          </div>

          <div
            style={{
              background: 'white',
              padding: '20px',
              width: '220px',
              borderRadius: '10px'
            }}
          >
            <h2>98%</h2>
            <p>Attendance</p>
          </div>

        </div>

        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
          alt="college"
          width="100%"
          style={{
            marginTop: '30px',
            height: '350px',
            objectFit: 'cover',
            borderRadius: '15px'
          }}
        />

      </div>

    </div>
  );
}

export default Dashboard;