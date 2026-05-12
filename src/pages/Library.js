import React from 'react';

function Library() {

  const books = [

    {
      title: 'Java Programming',
      author: 'James Gosling'
    },

    {
      title: 'Database Systems',
      author: 'Navathe'
    },

    {
      title: 'Operating Systems',
      author: 'Galvin'
    }

  ];

  return (

    <div
      style={{
        padding: '30px',
        background: '#f1f5f9',
        minHeight: '100vh'
      }}
    >

      <h1>Library Management</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: '20px'
        }}
      >

        {
          books.map((book, index) => (

            <div
              key={index}
              style={{
                background: 'white',
                padding: '20px',
                borderRadius: '10px'
              }}
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
                alt="book"
                width="100"
              />

              <h3>{book.title}</h3>

              <p>{book.author}</p>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default Library;