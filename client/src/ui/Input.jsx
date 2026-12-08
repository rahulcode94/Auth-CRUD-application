import React from 'react'

const Input = ({lable,type,placeholder,register}) => {
  return (
    <input type={type} placeholder={placeholder} {...register(lable)} required/>
  )
}

export default Input