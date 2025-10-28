import React, { useState } from 'react'
import classes from './Buyer_Signup.module.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';


const Buyer_Signup = () => {
  const[username,setUsername]= useState('');
  const[email,setEmail]= useState('');
  const[password,setPassword]= useState('');
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/BuyerSignup',{username,email,password,role:"buyer"})
    .then(result => {  //redirect to login page
      console.log(result)
      nav('/Login')
    })
    .catch(err => console.log(err))
  }

  return (
    <div className={classes.buyerSignupContainer}>
      <h2>Sign Up</h2>
        <form name='SignUpForm' className={classes.signUpForm} onSubmit={handleSubmit}>
            <label htmlFor="username" className={classes.label}>Username</label>
            <input className={classes.input} type="text" name="uname" placeholder="Username" onChange={(e) => setUsername(e.target.value)}/><br />
            <label htmlFor="email" className={classes.label}>Email Id</label>
            <input className={classes.input} type="email" name="email" placeholder="Email ID" onChange={(e)=> setEmail(e.target.value)}/><br/>
            <label htmlFor="password" className={classes.label}>Password</label>
            <input className={classes.input} type="password" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>
            <input type="hidden" name="role" value="buyer" />
            <input type="submit" value="Submit" className={classes.input}/>
        </form>
    </div>
  )
}

export default Buyer_Signup
