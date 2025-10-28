import classes from './Sign_in.module.css'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Sign_in = () => {
  const[email, setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[error, setError] = useState("");
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    try {
      const response = await axios.post('http://localhost:3000/login', {email, password}, { withCredentials: true });
      const { role } = response.data;

      if(role ===  "admin"){
        nav("/");
      }else if(role === "buyer"){
        nav("/");
      }else if(role === "seller"){
        nav("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "--Login failed--");
    } 
  }
  return (
    <section>
        <div className={`${classes.signInContainer} ${classes.vhContainer}`}>
            <div className={classes.signinFormContainer}>
                <h1>Sign In</h1>
                {error && <p className={classes.error}>{error}</p>}
                <form name='SignInForm' onSubmit={handleSubmit}>
                    <label htmlFor="email" className={classes.label}>Email</label>
                    <input type="email" name="email" placeholder="Email" className={classes.input} onChange={(e) => setEmail(e.target.value)}/><br />
                    <label htmlFor="password" className={classes.label}>Password</label>
                    <input type="password" name="password" placeholder="Password" className={classes.input} onChange={(e) => setPassword(e.target.value)}></input>
                    <input type="submit" value="Submit" className={classes.input}/>
                </form>
            </div>
        </div>
    </section>
  )
}

export default Sign_in