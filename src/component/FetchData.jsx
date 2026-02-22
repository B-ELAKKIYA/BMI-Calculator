import React, { useState, useEffect } from 'react';

function FetchData() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUser(data))
      
  }, []);

  return (
    <div>
      <h2>User List</h2>
      
        {user.map((u) => (
          <div key={u.id}> style={{border:"1px solid black",margin:"10px"}}
           <h3>{u.name}</h3> 
          <h3>{u.email}</h3>
          
          </div>
        ))}
    
    </div>
  );
}

export default FetchData;
