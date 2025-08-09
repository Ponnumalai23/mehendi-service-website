import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddWork.css";
import edit from "../Images/edit.png";
 
import Delete from "../Images/delete.png";

const AddWork = () => {
    const [title, setTitle] = useState("");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [works, setWorks] = useState([]);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchWorks();
    }, []);

    const fetchWorks = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/works");
            setWorks(res.data);
        } catch (error) {
            console.error("Error fetching works:", error);
        }
    };

    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("image", image);

        try {
            const response = await axios.post("http://localhost:8080/api/works/add", formData);
            setMessage(response.data.message);
            setTitle("");
            setImage(null);
            setShowForm(false);
            fetchWorks();
        } catch (error) {
            setMessage("Error uploading work");
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/works/${id}`);
            fetchWorks();
        } catch (error) {
            console.error("Error deleting work:", error);
        }
    };

    return (
        <div className="add-work-container">
            <h2>Add Our Works</h2>
            <button className="add-service-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? "Cancel" : "Add Work"}
            </button>

            {showForm && (
                <div className="form-container">
                    <h2 className="form-title">Add Work</h2>
                    <form className="add-work-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Enter Work Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <input type="file" accept="image/*" onChange={handleFileChange} required />
                        <button type="submit" className="upload-button">Upload</button>
                    </form>
                    {message && <p className="message">{message}</p>}
                </div>
            )}

            <table className="work-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Image</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {works.map((work) => (
                        <tr key={work._id}>
                            <td>{work.title}</td>
                            <td>
                                <img src={`http://localhost:8080${work.imageUrl}`} alt={work.title} className="table-image" />
                            </td>
                            <td>
                                <button className="action-button">
                                    <img src={edit} alt="Edit" className="action-icon" />
                                </button>
                                
                                <button className="action-button" onClick={() => handleDelete(work._id)}>
                                    <img src={Delete} alt="Delete" className="action-icon" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AddWork;
