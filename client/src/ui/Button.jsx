import React from 'react'

const Button = ({text,onClick,type }) => {
  const isDelete = text?.toLowerCase() === 'delete'

  return (
    <button className={`rounded-lg px-4 py-2 font-medium transition ${isDelete ? 'bg-rose-500 text-white hover:bg-rose-400' : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'}`}
     onClick={onClick} type={type}>{text}</button>
  )
}

export default Button
