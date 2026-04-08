import React from 'react'
import Button from './Button'
import { buttonList } from '../utils/constants'

const ButtonList = () => {
  return (
    <div className='flex'>
        {
            buttonList.map((button) => <Button name={button}  key={button}/>)
        }
        
    </div>
  )
}

export default ButtonList