import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Artist.css";
import edit from '../Images/edit.png';
import view from '../Images/view.png';
import Delete from '../Images/delete.png';

const Artist = () => {
  const [artists, setArtists] = useState([]);
  const [form, setForm] = useState({
    name: "",
    skill: "",
    description: "",
    experience: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    const res = await axios.get("http://localhost:8080/api/artists");
    setArtists(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));

    if (editingId) {
      await axios.put(`http://localhost:8080/api/artists/${editingId}`, formData);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:8080/api/artists/add", formData);
    }

    setForm({ name: "", skill: "", description: "", experience: "", image: null });
    setShowForm(false);
    fetchArtists();
  };

  const handleEdit = (artist) => {
    setForm({
      name: artist.name,
      skill: artist.skill,
      description: artist.description,
      experience: artist.experience,
      image: artist.image,
    });
    setEditingId(artist._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/api/artists/${id}`);
    fetchArtists();
  };

  const handleView = (artist) => {
    alert(`Name: ${artist.name}\nSkill: ${artist.skill}\nDescription: ${artist.description}\nExperience: ${artist.experience} years`);
  };

  return (
    <div className="artist-container">
      <h2>Manage Artists</h2>
      <button className="add-service-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Add Artist"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />

          <label>Skill:</label>
          <input type="text" name="skill" value={form.skill} onChange={handleChange} required />

          <label>Description:</label>
          <textarea name="description" value={form.description} onChange={handleChange} required></textarea>

          <label>Experience (years):</label>
          <input type="number" name="experience" value={form.experience} onChange={handleChange} required />

          <label>Upload Image:</label>
          <input type="file" onChange={handleImageChange} />

          <button type="submit" style={{ width: "150px" }}>
            {editingId ? "Update Artist" : "Add Artist"}
          </button>
        </form>
      )}

      <table className="artist-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Skill</th>
            <th>Description</th>
            <th>Experience (Years)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {artists.map((artist) => (
            <tr key={artist._id}>
              <td>{artist.name}</td>
              <td>{artist.skill}</td>
              <td>{artist.description}</td>
              <td>{artist.experience}</td>
              <td className="action-buttons">
                <button className="icon-btn" onClick={() => handleEdit(artist)}>
                  <img src={edit} alt="Edit" />
                </button>
                <button className="icon-btn" onClick={() => handleView(artist)}>
                  <img src={view} alt="View" />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(artist._id)}>
                  <img src={Delete} alt="Delete" />
                </button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Artist;
