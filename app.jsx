import React, { useEffect, useState } from "react";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Starting to fetch videos...");
    
    fetch("http://127.0.0.1:5000/videos", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })
      .then(response => {
        console.log("Response status:", response.status);
        return response.json();
      })
      .then(data => {
        console.log("Videos received:", data);
        setVideos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error details:", error);
        setError(error.toString());
        setLoading(false);
      });
  }, []);

  return (
    <div style={{padding: '20px', fontFamily: 'Arial', backgroundColor: '#f5f5f5', minHeight: '100vh'}}>
      <h1 style={{color: '#333'}}>YouTube Data Analytics Dashboard</h1>
      
      {loading && <p style={{fontSize: '18px', color: '#666'}}>Loading videos...</p>}
      
      {error && (
        <div style={{
          backgroundColor: '#ffebee',
          color: '#c62828',
          padding: '15px',
          borderRadius: '5px',
          marginTop: '20px'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {!loading && !error && (
        <>
          <p style={{fontSize: '18px', marginBottom: '20px'}}>
            <strong>Total Videos: {videos.length}</strong>
          </p>
          
          {videos.length === 0 ? (
            <p style={{color: '#999', fontSize: '16px'}}>No videos found. Check your youtube_videos.csv file.</p>
          ) : (
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'}}>
              {videos.map((video, index) => (
                <div key={index} style={{
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '15px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <h3 style={{margin: '0 0 10px 0', color: '#1976d2', fontSize: '16px'}}>
                    {video.title}
                  </h3>
                  <p style={{margin: '5px 0', color: '#666', fontSize: '14px'}}>
                    <strong>ID:</strong> {video.video_id}
                  </p>
                  <p style={{margin: '5px 0', color: '#666', fontSize: '14px'}}>
                    <strong>Published:</strong> {new Date(video.publish_date).toLocaleDateString()}
                  </p>
                  {video.views && (
                    <p style={{margin: '5px 0', color: '#4caf50', fontSize: '14px', fontWeight: 'bold'}}>
                      👁️ Views: {video.views}
                    </p>
                  )}
                  {video.likes && (
                    <p style={{margin: '5px 0', color: '#f44336', fontSize: '14px', fontWeight: 'bold'}}>
                      👍 Likes: {video.likes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
import React, { useEffect, useState } from "react";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Starting to fetch videos...");
    
    fetch("http://127.0.0.1:5000/videos", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })
      .then(response => {
        console.log("Response status:", response.status);
        return response.json();
      })
      .then(data => {
        console.log("Videos received:", data);
        setVideos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error details:", error);
        setError(error.toString());
        setLoading(false);
      });
  }, []);

  return (
    <div style={{padding: '20px', fontFamily: 'Arial', backgroundColor: '#f5f5f5', minHeight: '100vh'}}>
      <h1 style={{color: '#333'}}>YouTube Data Analytics Dashboard</h1>
      
      {loading && <p style={{fontSize: '18px', color: '#666'}}>Loading videos...</p>}
      
      {error && (
        <div style={{
          backgroundColor: '#ffebee',
          color: '#c62828',
          padding: '15px',
          borderRadius: '5px',
          marginTop: '20px'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {!loading && !error && (
        <>
          <p style={{fontSize: '18px', marginBottom: '20px'}}>
            <strong>Total Videos: {videos.length}</strong>
          </p>
          
          {videos.length === 0 ? (
            <p style={{color: '#999', fontSize: '16px'}}>No videos found. Check your youtube_videos.csv file.</p>
          ) : (
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'}}>
              {videos.map((video, index) => (
                <div key={index} style={{
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '15px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <h3 style={{margin: '0 0 10px 0', color: '#1976d2', fontSize: '16px'}}>
                    {video.title}
                  </h3>
                  <p style={{margin: '5px 0', color: '#666', fontSize: '14px'}}>
                    <strong>ID:</strong> {video.video_id}
                  </p>
                  <p style={{margin: '5px 0', color: '#666', fontSize: '14px'}}>
                    <strong>Published:</strong> {new Date(video.publish_date).toLocaleDateString()}
                  </p>
                  {video.views && (
                    <p style={{margin: '5px 0', color: '#4caf50', fontSize: '14px', fontWeight: 'bold'}}>
                      👁️ Views: {video.views}
                    </p>
                  )}
                  {video.likes && (
                    <p style={{margin: '5px 0', color: '#f44336', fontSize: '14px', fontWeight: 'bold'}}>
                      👍 Likes: {video.likes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
