import React, { useEffect, useRef, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux';
import { addMessages } from '../utils/chatSlice';
import { getRandomText, nameGenerate } from '../utils/helper';

const LiveChat = () => {

    const dispatch = useDispatch();
    const chats = useSelector((store) => store.chat.messages);
    const [message, setMessage] = useState("");
    // API polling
    useEffect(() => {
        const timer = setInterval(() => {
            // console.log("API pollling");
            dispatch(addMessages({name: nameGenerate(), message: getRandomText()}));
        },500)
        return () => clearInterval(timer);
    },[]);
  return (
    <>
    <div className='mx-2 border border-black bg-slate-100 w-full h-[500px] overflow-scroll flex flex-col-reverse'>
        {chats?.map((c,i)=> <ChatMessage key={i} name={c.name} message={c.message} />)}
        
    </div>
    <form className='border border-black w-full mx-2'  onSubmit={(e)=> {e.preventDefault();
        dispatch(addMessages({name: "kousika", message: message}));
        setMessage("");
    }}>
        <input className=' w-80 px-3'  value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Type a message...' />
        <button className='bg-green-200 ml-2 px-2 rounded-full'>Send🚀</button>
    </form>
    </>
  )
}

export default LiveChat