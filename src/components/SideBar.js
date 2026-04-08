import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const SideBar = () => {
    const isMenuOpen = useSelector((store)=> store.app.isMenuOpen);
    if (!isMenuOpen) return null;
  return (
    <div className='flex flex-col justify-between h-full min-w-48 shadow-lg p-3'>
        <ul className='flex flex-col justify-between'>
           <Link to="/"><li>🏠 Home</li></Link>
            <li>📱 Shorts</li>
            <li>📺 Subscriptions</li>
        </ul>
        <ul className=' mt-3'>
            <li>⚡You</li>
            <li>📚 History</li>
            <li>📋 Playlists</li>
            <li>⏱ Watch Later</li>
            <li>👍 Liked Videos</li>
            <li>📥 Downloads</li>
        </ul>
        <ul className=' mt-3'>
            <li>🔍 Explore</li>
            <li>🛍️ Shopping</li>
            <li>🎵 Musics</li>
            <li>🎬 Movies</li>
        </ul>
    </div>
  )
}

export default SideBar