
import { useSelector } from 'react-redux';
import VideoCard, { AdVideoCard } from './VideoCard';


const VideoContainer = () => {

    const movies = useSelector(store=> store.video.videos);
    
  return (
    <div className='flex flex-wrap'>
        {movies === null && <h1>Loading...</h1>}
        {movies[0] && <AdVideoCard movie={movies[0]} />}
        {movies && movies.map((movie,index) => <VideoCard movie={movie} key={movie.id + index}/>)}
    </div>
  )
}

export default VideoContainer