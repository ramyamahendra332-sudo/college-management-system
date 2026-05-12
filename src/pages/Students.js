import React from 'react';

function Students() {

  const students = [
    {
      name: 'Ram',
      department: 'Computer Science',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e'
    },
    {
      name: 'Priya',
      department: 'Mechanical',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330'
    },
    {
      name: 'Arun',
      department: 'IT',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'
    }
  ];

  return (
    <div style={{ padding: '30px', background: '#f1f5f9', minHeight: '100vh' }}>
      
      <h1>Students Dashboard</h1>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap'
      }}>

        {students.map((student, index) => (
          <div key={index} style={{
            width: '250px',
            background: 'white',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>

            <img
              src={student.image}
              alt="student"
              width="100%"
              height="200"
              style={{ objectFit: 'cover' }}
            />

            <div style={{ padding: '15px' }}>
              <h3>{student.name}</h3>
              <p>{student.department}</p>

              <button style={{
                width: '100%',
                padding: '8px',
                background: '#2563eb',
                color: 'white',
                border: 'none'
              }}>
                View Profile
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Students;