import { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
  email: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  useEffect(() => {
    axios.get('http://localhost:3000/api/users').then(res => {
      setUsers(res.data);
    });
  }, []);
  function handleSubmit() {
    axios.post('http://localhost:3000/api/users', { username, email }).then(res => {
      setUsers([...users, res.data]);
      setUsername('');
      setEmail('');
    });
  }


  return (
    <div>
      <h1>Users from Sequelize</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.username} - {user.email}</li>
        ))}
      </ul>
      <button onClick={() => handleSubmit()}>Add User</button>
      <input type="email" onChange={(e) => setEmail(e.target.value)}/>
      <input type="username" onChange={(e) => setUsername(e.target.value)}/>
    </div>
  );
}

export default App;
