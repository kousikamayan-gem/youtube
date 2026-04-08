import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeMenu } from '../utils/appSlice';
import { useSearchParams } from 'react-router-dom';
import { GOOGLE_API_KEY } from '../utils/constants';
import { addWatchVideo } from '../utils/videosSlice';
import CommentContainer from './CommentContainer';
import LiveChat from './LiveChat';

const WatchPage = () => {
    const dispatch = useDispatch();
    const watchVideo = useSelector((store) => store.video.watchVideo);
    dispatch(closeMenu());
    const [params] = useSearchParams();
    const getVideoDetails = async () => {
        const data = await fetch('https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=' + params.get("v") +'&key='+ GOOGLE_API_KEY);
        const json = await data.json();
        dispatch(addWatchVideo(json.items[0]));
        // console.log(json);
    }
    useEffect(()=> {
         getVideoDetails();
    },[]);
    if (!watchVideo) return <h1>Loading...</h1>
    const {snippet, statistics} = watchVideo;
    const {channelTitle, title} = snippet;
  return (
    <div className='w-full'>
    <div className='px-2 py-3 flex w-full'>
        <div>
            <iframe width="1100" height="500" 
        src={`https://www.youtube.com/embed/${params.get("v")}?si=oT6RaOnqA5vdEJoe`} 
        title="YouTube video player" frameBorder="0" allow="accelerometer; 
        autoplay; clipboard-write; encrypted-media; gyroscope; 
        picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" 
        allowFullScreen></iframe>
        <h1 className='font-bold text-lg'>{title}</h1>
        <p>Channel: {channelTitle}</p>
        </div>
        <div className='w-full'>
            <LiveChat />
        </div>
    </div>
    <div>
        <CommentContainer/>
    </div>
    </div>
  )
}

export default WatchPage