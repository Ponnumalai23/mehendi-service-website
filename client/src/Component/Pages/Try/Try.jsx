import React, { useEffect, useState } from 'react';
import './Try.css';
const Try = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/videos');
        if (!response.ok) {
          throw new Error('Failed to fetch videos');
        }
        const data = await response.json();
        console.log('Fetched videos:', data);
        setVideos(data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="try-container">
      <h2>Try Now</h2>
      <div className="video-list">
        {videos.length > 0 ? (
          videos.map((video, index) => (
            <div key={index} className="video-item">
              <p>{video.description}</p>
              <video width="400" controls>
                <source src={`http://localhost:8080/uploads/${video.videoPath}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ))
        ) : (
          <p>No videos available.</p>
        )}
      </div>
    </div>
  );
};

export default Try;
