import React from 'react'
import Seller_header from './Seller_header'
import classes from './Seller_main.module.css'
const Seller_main = () => {
  return (
    <div className={`${classes.mainContainer}`}>
      <Seller_header/>
    </div>
  )
}

export default Seller_main
