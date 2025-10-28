import React from 'react'
import classes from './AdminHeader.module.css'
import NavBar from '../../components/navbar/NavBar'
const AdminHeader = () => {

  return (
    <div className={classes.adminHeaderContainer}>
        <div className={classes.headercontent}>
            <p>Hello Admin! What would you like to do today?</p>
            <hr className={classes.headerRuler}/>    
        </div>
        <NavBar/>
    </div>
  )
}

export default AdminHeader
