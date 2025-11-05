import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";

function Login() {
    const[username,setusername]=useState('')
    const[userpass,setuserpass]=useState('')

    const navigate = useNavigate();

  const goToregister = () => {
    navigate("/Register"); 
  };
const goTodash = () => {
    navigate("/Dash"); 
  };


const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !userpass) {
      alert('Please fill in both fields');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];

  
    const validUser = storedUsers.find(
      (u) => u.username === username && u.password === userpass
    );

    if (validUser) {
      alert(`Welcome, ${username}! Login successful`);
      
      localStorage.setItem('loggedInUser', JSON.stringify(validUser));

    } else {
      alert('Invalid username or password');
    }
  };

  return (
    <div>
       <div>


        <form >

     <input
        type="text"
        value={username}
        onChange={(e) => setusername(e.target.value)}
        placeholder="username"
        className="border p-2 rounded "
      />

       <input
        type="password"
        value={userpass}
        onChange={(e) => setuserpass(e.target.value)}
        placeholder="password"
        className="border p-2 rounded"
      />
           
        </form>

        <Button variant="primary" onClick={handleLogin}>Login</Button>
        <button  onClick={ goTodash}>go to dash</button>


        <div>
            <p>dont have an account? </p>
            <button  onClick={ goToregister}>Register</button>
        </div>



       </div>

    </div>
  )
}

export default Login