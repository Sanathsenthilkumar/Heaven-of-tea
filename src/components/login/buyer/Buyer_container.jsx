import React from 'react'
import classes from './Buyer_container.module.css'
import styles from '../../../global.module.css'
import Buyer_Signup from './Buyer_Signup'

const Buyer_container = () => {
  return (
    <section>
        <div className={`${classes.mainBuyerContainer} ${styles.vhContainer}`}>
            <Buyer_Signup />
        </div>
    </section>
  )
}


export default Buyer_container
