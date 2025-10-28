import React from 'react'
import classes from './CartHeader.module.css'
import NavBar from '../navbar/NavBar'
function CartHeader() {
  return (
    <div className={classes.mainContainer}>
      <div className={classes.CartHeaderContainer}>
        <h1>Your Shopping cart</h1>
        <hr className={classes.cartHR}/>
      </div>
      <NavBar />
    </div>
  )
}

export default CartHeader
