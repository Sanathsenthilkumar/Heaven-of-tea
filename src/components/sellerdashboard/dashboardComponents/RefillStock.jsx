import React, { useState } from 'react'
import axios from 'axios'
import classes from './RefillStock.module.css'
import styles from '../../../global.module.css'
import { useNavigate } from 'react-router-dom'
function RefillStock() {

    const Navigate = useNavigate();
    const[productName,setProductName] = useState('');
    const[productQuantity,setProductQuantity] = useState('');

    const handleRefill = async (e) => {
        e.preventDefault(); 
        try{
            const result = await axios.post('http://localhost:3000/refillStock', { productName,productQuantity } , { withCredentials:true })
            console.log(result);
            Navigate('/SellerDashBoard')
        } catch(err) {
            console.log("Error occurred while refilling stock: ",err);
        }
    }
    const handleClose = (e) => {
        e.preventDefault();
        Navigate('/SellerDashBoard');
      }
  return (
    <section>
        <div className={`${classes.refillContainer} ${styles.borderRadius}`}>
            <form className={classes.refillProdForm}  onSubmit={handleRefill}>
                <p>Enter product details:</p><hr className={classes.headerRuler} />
                <label htmlFor="prod-name" className={classes.label}>Enter product name: </label><br />
                <input type="text" name='prod-name' placeholder='Product name' className={classes.input} onChange={(e) => setProductName(e.target.value)}/><br />
                <label htmlFor="prod-quantity" className={classes.label}>Enter product quantity: </label><br />
                <input type="number" name='prod-quantity' placeholder='Product quantity' className={classes.input} onChange={(e) => setProductQuantity(e.target.value)}/><br />
                <input type="submit" value="Refill" className={`${classes.submit} ${styles.borderRadius}`}/>
                <button className={`${classes.submit} ${styles.borderRadius}`} onClick={handleClose}>Close</button>
            </form>
        </div>
    </section>
  )
}

export default RefillStock
