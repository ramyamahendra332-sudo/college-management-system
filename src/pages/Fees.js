import React from 'react';

function Fees() {

  const fees = [

    {
      name: 'Ram',
      status: 'Paid'
    },

    {
      name: 'Priya',
      status: 'Pending'
    }

  ];

  return (

    <div
      style={{
        padding: '30px'
      }}
    >

      <h1>Fees Management</h1>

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
            fees.map((fee, index) => (

              <tr key={index}>

                <td style={{ padding: '15px' }}>
                  {fee.name}
                </td>

                <td>{fee.status}</td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default Fees;