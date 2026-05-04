import React, { useState, useEffect } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching data from the API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User Directory</h2>
      <div style={styles.grid}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            {/* Generating an image based on user initials */}
            <img 
              src={`https://ui-avatars.com/api/?name=${user.name}&background=random&size=128`} 
              alt={user.name} 
              style={styles.avatar}
            />
            <h3 style={styles.name}>{user.name}</h3>
            <p style={styles.info}><strong>Email:</strong> {user.email}</p>
            <p style={styles.info}><strong>Company:</strong> {user.company.name}</p>
            <p style={styles.info}><strong>Website:</strong> {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Simple inline styles for a clean layout
const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif' },
  title: { textAlign: 'center', color: '#333' },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
    gap: '20px' 
  },
  card: { 
    border: '1px solid #ddd', 
    borderRadius: '8px', 
    padding: '15px', 
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  avatar: { borderRadius: '50%', marginBottom: '10px' },
  name: { fontSize: '1.2rem', margin: '10px 0' },
  info: { fontSize: '0.9rem', color: '#555', margin: '5px 0' }
};

export default UserList;