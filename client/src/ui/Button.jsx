import React from 'react'

const Button = ({text,onClick,type }) => {
  return (
    <button className='bg-blue-400 p-4 rounded'
     onClick={onClick} type={type}>{text}</button>
  )
}

export default Button