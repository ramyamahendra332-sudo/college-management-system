import React from 'react';

function Results() {

  const results = [

    {
      name: 'Ram',
      grade: 'A'
    },

    {
      name: 'Priya',
      grade: 'B+'
    }

  ];

  return (

    <div
      style={{
        padding: '30px'
      }}
    >

      <h1>Results</h1>

      <table
        style={{
          width: '100%',
          background: 'white'
        }}
      >

        <thead>

          <tr
            style={{
              background: '#2563eb',
              color: 'white'
            }}
          >

            <th style={{ padding: '15px' }}>
              Student
            </th>

            <th>Grade</th>

          </tr>

        </thead>

        <tbody>

          {
            results.map((result, index) => (

              <tr key={index}>

                <td style={{ padding: '15px' }}>
                  {result.name}
                </td>

                <td>{result.grade}</td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default Results;