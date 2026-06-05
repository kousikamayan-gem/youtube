import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMenu } from '../utils/appSlice';
import { YOUTUBE_SEARCH_API } from '../utils/constants';
import { addCacheResults } from '../utils/cacheSlice';

const Head = () => {

    const dispatch = useDispatch();
    const [showSearchMenu, setShowSearchMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestedValues, setSuggestedValues] = useState([]);
    const cache = useSelector((store) => store.cache.cacheResults);

    useEffect(() => {
        
         const timer = setTimeout(() => {
            if(cache[searchQuery]) {
                setSuggestedValues(cache[searchQuery]);
            } else {
                 getSearchItem();
            }
            // console.log(searchQuery);
        }, 200);

        return () => { clearTimeout(timer) };
    },[searchQuery]);
    const getSearchItem = async () => {
        
        const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
        const json = await data.json();
        setSuggestedValues(json[1]);
        dispatch(addCacheResults({[searchQuery]: json[1]}));
    }

    const handleMenuToggle = () => {
        dispatch(toggleMenu());
    }
  return (
    <div className='grid grid-flow-col shadow-lg p-3 fixed w-full bg-white z-10'>
        <div className='flex col-span-2 px-3 gap-2 mt-2'>
            <img onClick={handleMenuToggle} className='w-6 h-6 cursor-pointer' alt="menu" src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1280px-Hamburger_icon.svg.png'/>
            <img className='w-24 h-6  ' alt='logo' src='https://upload.wikimedia.org/wikipedia/commons/3/34/YouTube_logo_%282017%29.png'/>
        </div>
        <div className='col-span-9 '>
            <div>
            <input value={searchQuery} className='w-3/4 border border-gray-400 rounded-l-full px-5 py-2' 
            type='text' onChange={(e)=> setSearchQuery(e.target.value)}
            onFocus={()=> setShowSearchMenu(true)} onBlur={()=> setShowSearchMenu(false)}
             placeholder='Search'/>
            <button className='border border-gray-400 rounded-r-full px-3 py-2'>🔍</button>
            </div>
            {suggestedValues.length > 0 && showSearchMenu && (<div className='absolute bg-white w-[49rem] shadow-lg py-2 px-5 mt-1 border border-gray-300 rounded-lg'>
                <ul>
                    {suggestedValues.map((s) => <li key={s} className='py-2 shadow hover:bg-gray-200'> 🔍{s}</li>)}
                </ul>
            </div>)}
            
        </div>
        <div className='col-span-1 '>
            <img className='w-10' alt='profile' src='https://png.pngtree.com/png-vector/20191110/ourmid/pngtree-avatar-icon-profile-icon-member-login-vector-isolated-png-image_1978396.jpg'/>
        </div>
    </div>
  )
}

export default Head