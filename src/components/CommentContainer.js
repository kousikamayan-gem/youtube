import React from 'react'
import Comment from './Comment'
import CommentList from './CommentList'

const CommentContainer = () => {
    const commentsData = [
      {
        name: "Shivaji",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
        replies: [
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
          },
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
            replies: [
              {
                name: "Shivaji",
                text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
              },
              {
                name: "Shivaji",
                text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
              },
            ],
          },
        ],
      },
      {
        name: "Shivaji",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
        replies: [
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
            replies: [
              {
                name: "Shivaji",
                text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
              },
              {
                name: "Shivaji",
                text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
              },
            ],
          },
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
          },
        ],
      },
      {
        name: "Shivaji",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
        replies: [
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
          },
          {
            name: "Shivaji",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
          },
        ],
      },
      {
        name: "Shivaji",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.",
      },
    ];
  return (
    <div className=' px-5 '>
        <h1 className='text-xl font-bold'>Comment</h1>
        <CommentList commentsData={commentsData} />
    </div>
  )
}

export default CommentContainer