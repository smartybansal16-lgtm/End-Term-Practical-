import React from 'react';
const ChildComponent = ({ name, age }) => {
  return (
    <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '8px' }}>
      <h2>Child Section</h2>
      <p>Name received: <b>{name}</b></p>
      <p>Age received: <b>{age}</b></p>
    </div>
  );
};
const ParentComponent = () => {
  // Variables define kiye
  const userName = "Prince";
  const userAge = 20;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Parent Component</h1>
      <hr />
      {}
      <ChildComponent name={userName} age={userAge} />
    </div>
  );
};

export default ParentComponent;