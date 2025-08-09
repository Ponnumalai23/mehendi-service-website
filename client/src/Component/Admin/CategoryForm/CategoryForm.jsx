import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CategoryForm.css";
import editIcon from "../Images/edit.png";  
import deleteIcon from "../Images/delete.png";  
const CategoryForm = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8080/api/categories/${editingId}`, { name: categoryName });
      } else {
        await axios.post("http://localhost:8080/api/categories", { name: categoryName });
      }
      setCategoryName("");
      setEditingId(null);
      setShowForm(false);
      fetchCategories();
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const handleEdit = (category) => {
    setCategoryName(category.name);
    setEditingId(category._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/categories/${id}`);
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return (
    <div className="category--container">
      <button className="toggle-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close" : "Add Category"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="category-form">
          <label htmlFor="category">Category Name</label>
          <input
            type="text"
            name="category"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            required
          />
          <div className="form-buttons">
            <button type="submit">{editingId ? "Update" : "Add"}</button>
            
          </div>
        </form>
      )}

      <table className="category-table">
        <thead>
          <tr>
            <th>Category Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category._id}>
              <td>{category.name}</td>
              <td>
                <button className="icon-btn" onClick={() => handleEdit(category)}>
                  <img src={editIcon} alt="Edit" />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(category._id)}>
                  <img src={deleteIcon} alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryForm;
