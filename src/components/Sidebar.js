import React from 'react';

import { Link } from 'react-router-dom';

function Sidebar() {

  return (

    <div
      style={{
        width: '250px',
        background: '#0f172a',
        color: 'white',
        height: '100vh',
        padding: '20px',
        position: 'fixed'
      }}
    >

      <h2>College CMS</h2>

      <hr />

      <p>
        <Link
          to="/dashboard"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Dashboard
        </Link>
      </p>

      <p>
        <Link
          to="/students"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Students
        </Link>
      </p>

      <p>
        <Link
          to="/teachers"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Teachers
        </Link>
      </p>

      <p>
        <Link
          to="/attendance"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Attendance
        </Link>
      </p>

      <p>
        <Link
          to="/library"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Library
        </Link>
      </p>

      <p>
        <Link
          to="/fees"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Fees
        </Link>
      </p>

      <p>
        <Link
          to="/exams"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Exams
        </Link>
      </p>

      <p>
        <Link
          to="/results"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Results
        </Link>
      </p>

      <p>
        <Link
          to="/settings"
          style={{
            color: 'white',
            textDecoration: 'none'
          }}
        >
          Settings
        </Link>
      </p>

    </div>
  );
}

export default Sidebar;