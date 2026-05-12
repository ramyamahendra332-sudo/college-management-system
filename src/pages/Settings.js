import React from 'react';

function Settings() {

  return (

    <div
      style={{
        padding: '30px',
        background: '#f1f5f9',
        minHeight: '100vh'
      }}
    >

      <h1>Settings</h1>

      <div
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '10px',
          width: '400px'
        }}
      >

        <input
          placeholder="College Name"
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '15px'
          }}
        />

        <input
          placeholder="Admin Email"
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '15px'
          }}
        />

        <button
          style={{
            width: '100%',
            padding: '12px',
            background: '#2563eb',
            color: 'white',
            border: 'none'
          }}
        >
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;