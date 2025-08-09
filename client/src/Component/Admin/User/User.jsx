import React, { useEffect, useState } from "react";
import editIcon from "../Images/edit.png";
import viewIcon from "../Images/view.png";
import deleteIcon from "../Images/delete.png";
 

const User = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "client",
  });
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleInputChange = (e) => {
    if (editingUser) {
      setEditingUser({ ...editingUser, [e.target.name]: e.target.value });
    } else {
      setNewUser({ ...newUser, [e.target.name]: e.target.value });
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) throw new Error("Failed to add user");

      const addedUser = await response.json();
      setUsers([...users, addedUser]);
      setShowForm(false);
      setNewUser({ username: "", email: "", password: "", role: "client" });
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const handleEditUser = (id) => {
    const userToEdit = users.find((user) => user._id === id);
    setEditingUser(userToEdit);
    setShowForm(true);
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8080/api/users/${editingUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingUser),
      });

      if (!response.ok) throw new Error("Failed to update user");

      setUsers(users.map((user) => (user._id === editingUser._id ? editingUser : user)));
      setEditingUser(null);
      setShowForm(false);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleViewUser = (id) => {
    const user = users.find((user) => user._id === id);
    if (user) {
      alert(`User Details:\n\nUsername: ${user.username}\nEmail: ${user.email}\nRole: ${user.role}`);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/users/${id}`, { method: "DELETE" });
      setUsers(users.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="user-container">
      <h2>User Management</h2>
      <button className="add-service-btn" onClick={() => { setShowForm(!showForm); setEditingUser(null); }}>
        
        {showForm ? "Close" : "Add User"}
      </button>

      {showForm && (
        <div className="user-form">
          <form onSubmit={editingUser ? handleUpdateUser : handleAddUser}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={editingUser ? editingUser.username : newUser.username}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={editingUser ? editingUser.email : newUser.email}
              onChange={handleInputChange}
              required
            />
            {!editingUser && (
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={newUser.password}
                onChange={handleInputChange}
                required
              />
            )}
            <select name="role" value={editingUser ? editingUser.role : newUser.role} onChange={handleInputChange}>
              <option value="client">Client</option>
              <option value="admin">Admin</option>
            </select>
            <button type="submit" className="save-btn">{editingUser ? "Update User" : "Save User"}</button>
          </form>
        </div>
      )}

      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button className="icon-btn edit" onClick={() => handleEditUser(user._id)}>
                    <img src={editIcon} alt="Edit" className="action-icon" />
                  </button>
                  <button className="icon-btn view" onClick={() => handleViewUser(user._id)}>
                    <img src={viewIcon} alt="View" className="action-icon" />
                  </button>
                  <button className="icon-btn delete" onClick={() => handleDeleteUser(user._id)}>
                    <img src={deleteIcon} alt="Delete" className="action-icon" />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default User;
