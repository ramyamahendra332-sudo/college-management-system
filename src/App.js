import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// pages (YOU SAID THESE EXIST INSIDE /pages)
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';

import Teachers from './pages/Teachers';
import Exams from './pages/Exams';

import Attendance from './pages/Attendance';
import Fees from './pages/Fees';
import Results from './pages/Results';
import Settings from './pages/Settings';
import Library from './pages/Library';

function App() {
  return (
    <Router>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Main */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />

        {/* Modules */}
        <Route path="/teacher" element={<Teachers />} />
        <Route path="/exam" element={<Exams />} />

        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/results" element={<Results />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/library" element={<Library />} />

      </Routes>
    </Router>
  );
}

export default App;