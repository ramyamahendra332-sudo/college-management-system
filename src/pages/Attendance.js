import React from 'react';

function Attendance() {

  const students = [

    {
      name: 'Ram',
      status: 'Present'
    },

    {
      name: 'Priya',
      status: 'Absent'
    },

    {
      name: 'Arun',
      status: 'Present'
    }

  ];

  return (

    <div
      style={{
        padding: '30px',
        background: '#f8fafc',
        minHeight: '100vh'
      }}
    >

      <h1>Attendance System</h1>

      <table
        style={{
          width: '100%',
          background: 'white',
          borderCollapse: 'collapse'
        }}
      >

        <thead>

          <tr
            style={{
              background: '#2563eb',
              color: 'white'
            }}
          >

            <th style={{ padding: '15px' }}>Student</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {
            students.map((student, index) => (

              <tr key={index}>

                <td style={{ padding: '15px' }}>
                  {student.name}
                </td>

                <td>
                  {student.status}
                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default Attendance;