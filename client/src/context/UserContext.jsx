
import React, { useState, createContext, useEffect } from 'react'

export const UserContext = createContext()
const API_URL = "http://localhost:8000/api/users";

const UserStore = ({ children }) => {




    const [items, setItems] = useState([])

    useEffect(() => {
        async function getUsers() {
            try {
                const response = await fetch(API_URL);
                const users = await response.json()
                setItems(users);
            } catch (error) {
                console.error("could not load users", error)

            }
        }

        getUsers()
    }, [])

    async function addUser(data) {
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            console.log(response)
            const newUser = await response.json();
            console.log(newUser)
            setItems((prev) => [...prev, newUser])
        } catch (error) {
            console.log("could not add user", error)

        }

    }

    async function deleteUser(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                
                method: "DELETE",
            });
            console.log(response)

            if (!response.ok) {
                throw new Error(`Delete failed: ${response.status}`);
            }

            setItems((previousItems) =>
                previousItems.filter((item) => item._id !== id)
            );
        } catch (error) {
            console.error("Could not delete user:", error);
        }
    }




    return (
        <UserContext.Provider value={{ items, addUser,deleteUser }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserStore


