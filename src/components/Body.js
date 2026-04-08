import React, { useEffect, useState } from 'react'
import SideBar from './SideBar'
import MainContainer from './MainContainer'
import { useDispatch, useSelector } from 'react-redux';
import { YOUTUBE_VIDEOS_API } from '../utils/constants';
import { addVideos } from '../utils/videosSlice';
import { Outlet } from 'react-router-dom';

const Body = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    useEffect(()=> {
        let timeout;
        const handleScroll = () => {
            clearTimeout(timeout);
            timeout = setTimeout(()=> {
                if(window.scrollY > 3000 && !loading) {
                    setLoading(true);
                    getVideos().then(()=> setLoading(false));
                }
                console.log("scroll", window.scrollY);
            },500)

        }
        //Inifinite scroll
        window.addEventListener("scroll", handleScroll);
        getVideos();
        return () => window.removeEventListener("scroll", handleScroll);
    },[loading])
    const getVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEOS_API);
        const json = await data.json();
        dispatch(addVideos(json.items));
    }
  return (
    <div className='flex mt-20 absolute w-full'>
        <SideBar/>
        <Outlet/>
    </div>
  )
}

export default Body