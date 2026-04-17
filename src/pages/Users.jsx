import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  const handleClick = (id) => {
    navigate(`/user/${id}`);
  };

  return (
    <div className="container">
      <h1>User List</h1>
      {users.map((user) => (
        <div
          key={user.id}
          className="user-card"
          onClick={() => handleClick(user.id)}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}

export default Users;