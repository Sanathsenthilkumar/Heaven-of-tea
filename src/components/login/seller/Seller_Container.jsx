import React from 'react'
import classes from './Seller_Container.module.css'
import styles from '../../../global.module.css'
import Seller_Signup from './Seller_Signup'
const Seller_Container = () => {
  return (
    <section>
        <div className={`${classes.sellerContainer} ${styles.vhContainer}`}>
            <Seller_Signup/>
        </div>
    </section>
  )
}

export default Seller_Container
