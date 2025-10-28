import { React, useState, useEffect } from 'react'
import classes from './BuyerHeader.module.css'
import NavBar from '../../components/navbar/NavBar'
import axios from 'axios'
const AdminHeader = () => {
  const[name, setName] = useState("");
  useEffect(() => {
      const fetchName = async () => {
        axios.get("http://localhost:3000/getUsername", { withCredentials: true })
          .then((res)  => {
            setName(res.data.username); 
          })
          .catch((err) => {
            console.error("Error fetching name:", err);
          })
          
      }
      fetchName();
    }, [])
  return (
    <div className={classes.adminHeaderContainer}>
        <div className={classes.headercontent}>
            {/* display buyer's name here */}
            <p>Hello {name}! What would you like to do today?</p>
            <hr className={classes.headerRuler}/>    
        </div>
        <NavBar/>
    </div>
  )
}

export default AdminHeader
