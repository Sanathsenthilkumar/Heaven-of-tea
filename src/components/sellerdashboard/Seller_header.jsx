import {React, useState, useEffect} from 'react'
import classes from './Seller_header.module.css'
import NavBar from '../../components/navbar/NavBar'
import axios from 'axios'
const Seller_header = () => {
  const[ name, setName] = useState("");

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
    <div className={classes.sellerDashboardHeader}>
      <div className="sellerHeaderContent">
        <h1>Welcome {name}! what would you like to do today?</h1>
        <hr className={classes.headerRuler}/>
        <div className={classes.navbar}><NavBar/></div>
      </div>
    </div>
  )
}

export default Seller_header
