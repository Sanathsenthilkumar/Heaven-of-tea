import React, { useEffect, useState } from 'react'
import classes from './NavBar.module.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function NavBar() {
  const nav = useNavigate()
  const[isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const fetchAuthStatus = async () => {
      try {
        const response = await axios.get('http://localhost:3000/user', {withCredentials: true});
        setIsLoggedIn(response.data.isAuthenticated);
      } catch(err) {
        console.error('Error fetching auth status:', err);
      }
    };
    fetchAuthStatus();
  }, []);

  const handleClick = async () => {
    try{
      const res = await axios.delete("http://localhost:3000/logout", { withCredentials: true });
      if(res.status === 200){
        setIsLoggedIn(false);
        nav("/");
      } else {
        console.log("Logout failed: ", res.data);
      }
    }catch (err) {
      alert("Server error"+ err.message);
    }
  }
  const roleRedirect = async () => {
    try {
      const response = await axios.get('http://localhost:3000/user', { withCredentials: true });
      if(response.data.isAuthenticated === false){
        nav("/login");
        return;
      }
      const { role } = response.data;
      if(role === "admin"){
        nav("/AdminDashboard");
      }else if(role === "buyer"){
        nav("/BuyerDashboard");
      }else if(role === "seller"){
        nav("/SellerDashboard");
      }
    } catch (err) {
      console.error('Error fetching user role:', err);
      nav("/login");
    }
  }

  return (
    <nav className={classes.navigationBar}>
            <a href="/" className={classes.homePage}>HeavenOfTea</a>
            <ul>
                <li><a href="/Take-a-survey" className={classes.liActive}>Take a Survey</a></li>
                <li className={classes.endListItem}><a className={classes.liActive} onClick={roleRedirect}>Dashboard</a></li>
                <li className={classes.endListItem}><a href="/shop" className={classes.liActive}>Shop</a></li>
                <li className={classes.endListItem}>
                { 
                isLoggedIn ? 
                <a href='/' className={classes.liActive} onClick={handleClick}>Logout</a> 
                : <a href='login' className={classes.liActive}>Login</a> 
                }
                </li>
            </ul>
        </nav>
  )
}

export default NavBar
