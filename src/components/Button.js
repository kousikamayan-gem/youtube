import React from 'react'

const Button = ({name}) => {
  return (
    <div className='my-2 mx-2'>
        <button className='px-4 py-1 border-gray-200 bg-gray-200 rounded-lg font-bold'>{name}</button>
    </div>
  )
}

export default Button