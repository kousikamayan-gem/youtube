import React from 'react'
import Comment from './Comment'

const CommentList = ({ commentsData }) => {
    
  return (
    <>
      {commentsData?.map((comment, index) => (
       <div>
         <Comment key={index} comment={comment} />
        <div className='pl-5 border-l-2 border-gray-200'>
            <CommentList commentsData={comment.replies} />
        </div>
       </div>
        
      ))}
    </>

  )
}

export default CommentList