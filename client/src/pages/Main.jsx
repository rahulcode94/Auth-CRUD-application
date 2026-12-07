import React, { useContext, useState } from 'react'
import Home from './Home'
import { UserContext } from '../context/UserContext'

const Main = () => {
    const [email,setEmail] = useState("")
    const [name,setName] = useState("")

   const{ addUser,items,deleteUser} =  useContext(UserContext)

    function handleSubmit(e){
        e.preventDefault()
        const myuser = {
            email:email,
            name:name
        }
        console.log(myuser)
        addUser(myuser)


    }

  return (
    <div>
        <Home/>
        <form onSubmit={handleSubmit}>
            <div>
            <label>Enter Email</label>
            <input
            value={email}
            type='email'
            required


            placeholder='Enter Your email'
            onChange={(e)=> setEmail(e.target.value)}
            
            />
            </div>

            <div>
            <label>Enter Your Name</label>
            <input
            value={name}
            type='text'
            required
            placeholder='Enter name'
            onChange={(e)=> setName(e.target.value)}

            />
            </div>

            <button type='submit'>Add</button>
        </form>


        <div>
            <ul>
                {
                    items.map((item)=>(
                        <li key={item._id}>{item.name} and {item.email}
                        <button onClick={() => deleteUser(item._id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default Main