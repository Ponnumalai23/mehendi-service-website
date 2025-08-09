import React, { useState } from 'react';

const TrtNow = () => {
  const [description, setDescription] = useState('');
  const [video, setVideo] = useState(null);
  const [message, setMessage] = useState('');
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    setVideo(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description || !video) {
      setMessage('Please provide a description and select a video.');
      return;
    }

    const formData = new FormData();
    formData.append('description', description);
    formData.append('video', video);

    try {
      const response = await fetch('http://localhost:8080/api/trtnow/upload', {
        method: 'POST',
        body: formData,
        onUploadProgress: (progressEvent) => {
          setProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total));
        },
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.error('Error uploading video:', error);
      setMessage('Error uploading video.');
    }
  };

  return (
    <div className="trtnow-container">
      <h2>Upload Video</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input type="file" accept="video/*" onChange={handleFileChange} required />
        <button type="submit">Upload</button>
        {progress > 0 && <p>Uploading: {progress}%</p>}
      </form>
    </div>
  );
};

export default TrtNow;
