import React from 'react'
import classes from './ShopHeader.module.css'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../cart/CartContext';
import NavBar from '../navbar/NavBar';

const ShopHeader = () => {
  const { getCartCount } = useCart();
  
  return (
    <div className={classes.headerContainer}>
        <h1>HeavenOfTea - Sip, Savour, Serenity</h1>
        <hr className={classes.headerRuler}/>
        <Link to="/cart" className={classes.cartLink}>
          <div className={classes.cartContainer}>
            <FaShoppingCart className={classes.cartIcon} />
            {getCartCount() > 0 && <span className={classes.cartCount}>{getCartCount()}</span>}
          </div>
      </Link>
      <NavBar />
    </div>
  )
}

export default ShopHeader
