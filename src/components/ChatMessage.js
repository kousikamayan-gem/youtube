import React from 'react'

const ChatMessage = ({name, message}) => {
  return (
    <div className='flex py-2 shadow-inner w-full px-5'>
        {/* <div className='col-span-1 '> */}
            <img className='w-8 h-8 rounded-full' alt='profile' src='https://png.pngtree.com/png-vector/20191110/ourmid/pngtree-avatar-icon-profile-icon-member-login-vector-isolated-png-image_1978396.jpg'/>
        {/* </div> */}
        <div className='px-3'>
            <span className='font-bold'>{name}</span>
        <span className='mx-2'>{message}</span>
        </div>
    </div>
  )
}

export default ChatMessage