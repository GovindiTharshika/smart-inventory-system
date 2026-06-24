import React from 'react';
import Inventory from './components/Inventory';
import Billing from './components/Billing';

function App() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Smart Inventory & Invoice System</h1>
      <hr style={{ marginBottom: '30px' }} />
      <Inventory />
      <Billing />
    </div>
  );
}

export default App;