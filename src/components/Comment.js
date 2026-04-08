import React from 'react'

const Comment = ({comment}) => {
  return (
    <div className='flex flex-col gap-2 my-2'>
        <img className='h-8 w-8' alt='user' src='https://png.pngtree.com/png-vector/20191110/ourmid/pngtree-avatar-icon-profile-icon-member-login-vector-isolated-png-image_1978396.jpg' />
            <p className='font-bold'>{comment.name}</p>
            <p>{comment.text}</p>

    </div>
  )
}

export default Comment