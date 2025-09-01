import React, { useState, useEffect } from 'react';
import Video from './Video';
import supabase from './supabaseClient';
import './App.css';

function App() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      const { data, error } = await supabase.from('videos').select('*');
      if (error) {
        console.error('Gabim gjate marrjes së videove:', error);
      } else {
        setVideos(data);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="app">
      <div className="app__videos">
        {videos.map(({ id, url, channel, description, song, likes, messages, shares }) => (
          <Video key={id} url={url} channel={channel} description={description} song={song} likes={likes} messages={messages} shares={shares} />
        ))}
      </div>
    </div>
  );
}

export default App;
