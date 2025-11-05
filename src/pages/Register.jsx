import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";

function Register() {
    const[username,setUsername]=useState('')
    const[userpass,setUserpass]=useState('')


const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !userpass) {
      alert('Please fill in both fields');
      return;
    }

   
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    const userExists = existingUsers.find((u) => u.username === username);
    if (userExists) {
      alert('Username already exists!');
      return;
    }

 
    const newUser = { username, password: userpass };
    existingUsers.push(newUser);

    localStorage.setItem('users', JSON.stringify(existingUsers));

    alert('Registration successful!');
    
  };

  return (
    <div>

         <div>


        <form >

     <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
        className="border p-2 rounded "
      />

       <input
        type="password"
        value={userpass}
        onChange={(e) => setUserpass(e.target.value)}
        placeholder="password"
        className="border p-2 rounded"
      />
           
        </form>

        <Button variant="primary" onClick={handleSubmit}>Register</Button>



       </div>

    </div>
  )
}

export default Register