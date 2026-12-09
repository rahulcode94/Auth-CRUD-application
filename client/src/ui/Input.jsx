import React from 'react'

const Input = ({lable,type,placeholder,register}) => {
  return (
    <input
      className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-cyan-300"
      type={type}
      placeholder={placeholder}
      {...register(lable, { required: true })}
    />
  )
}

export default Input
