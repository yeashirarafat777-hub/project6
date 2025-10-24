import React, { useEffect, useState } from 'react';

export default function Preloader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    window.addEventListener('load', () => {
      setLoaded(true);
      document.body.classList.add('loaded');
    });
  }, []);

  return (
    <div className={`preload${loaded ? ' loaded' : ''}`} data-preaload>
      <div className="circle" />
      <p className="text">Grilli</p>
    </div>
  );
}