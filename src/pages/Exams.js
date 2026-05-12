import React from 'react';

function Exams() {

  const exams = [

    {
      subject: 'Mathematics',
      time: '10 AM'
    },

    {
      subject: 'Physics',
      time: '1 PM'
    }

  ];

  return (

    <div
      style={{
        padding: '30px'
      }}
    >

      <h1>Exam Schedule</h1>

      {
        exams.map((exam, index) => (

          <div
            key={index}
            style={{
              background: 'white',
              padding: '20px',
              marginBottom: '20px',
              borderRadius: '10px'
            }}
          >

            <h2>{exam.subject}</h2>

            <p>{exam.time}</p>

          </div>

        ))
      }

    </div>
  );
}

export default Exams;