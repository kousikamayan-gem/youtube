import React from 'react'
import { Link } from 'react-router-dom';

const VideoCard = ({movie}) => {
    const {snippet, statistics} = movie;
    const {channelTitle, title} = snippet;
  return (
    <div className='shadow-lg px-2 py-3 w-72 mx-2 bg-gray-50'>
        {/* {console.log(movie)} */}
        <Link to={`/watch?v=${movie.id}`} >
            <img alt='thumnail' src={snippet.thumbnails.medium.url}/>
        </Link>
        <h3 className='font-bold text-md'>{title}</h3>
        <p>{channelTitle}</p>
        {statistics.viewCount} views
    </div>

  )
}

// Higher Order Component
export const AdVideoCard = ({ movie }) => {
    return (
        <div className='border border-red-900'>
            <VideoCard  movie={movie}/>
        </div>
    )
}


export default VideoCard