import classes from './BuyOrSell.module.css'
import styles from '../../../global.module.css'
import React from 'react'
import { Link } from 'react-router-dom'

const BuyOrSell = () => {
  return (
    <section>
        <div className={`${classes.choiceContainer} ${styles.vhContainer}`}>
            <div className={classes.choiceTextContainer}>
              <p>What path will you choose today? As a buyer, unlock a world of exclusive products. As a seller, showcase your unique offerings and expand your
                reach. Your journey starts here!</p>
            </div>
            <div className={`${classes.choiceSelectContainer} ${styles.borderRadius}`}>
              <Link to='/BuyerSignup'>
                <button className={styles.borderRadius}>I'm a Buyer</button>
              </Link>
              <Link to='/SellerSignup'>
                <button className={styles.borderRadius}>I'm a Seller</button>
              </Link>
            </div>
        </div>
    </section>
  )
}

export default BuyOrSell
