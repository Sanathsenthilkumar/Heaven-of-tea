import React, { useState } from 'react'
import axios from 'axios'
import classes from './DeleteProduct.module.css'
import styles from '../../../global.module.css'
import { useNavigate } from 'react-router-dom'
const DeleteProduct = () => {
  const Navigate = useNavigate();
  const[productName,setProductName] = useState('');
  const[confirmation,setConfirmation] = useState('')

  const handleSubmit = async (e)=> {
    e.preventDefault();
    // const formData = new FormData();
    // formData.append('productName',productName);
    // formData.append('conformation',conformation);
    try{
      const result = await axios.post('http://localhost:3000/deleteProducts', { productName, confirmation }, { withCredentials:true })
      console.log(result);
      Navigate('/SellerDashBoard')
    } catch (err) {
      console.log("Error occured while deleting product: ",err);
    }
  }
  
  const handleClose = (e) => {
    e.preventDefault();
    Navigate('/SellerDashBoard');
  }
  return (
    <section>
        <div className={`${classes.delContainer} ${styles.borderRadius}`}>
            <form className={classes.delProdForm}  onSubmit={handleSubmit}>
                <p className={classes.formHeader}>Enter product details:</p><hr className={classes.headerRuler} />
                <label htmlFor="prod-name" className={classes.label}>Enter product name: </label><br />
                <input type="text" name='prod-name' placeholder='Product name' className={classes.input} onChange={(e) => setProductName(e.target.value)}/><br />
                <label htmlFor="confirmation" className={classes.label}>Are you sure you want to delete this product?</label><br />
                <input type="radio" name='confirmation' value="Yes"className={classes.input} onChange={() => setConfirmation("Yes")} /><label className={classes.label}>Yes</label><br />
                <input type="radio" name='confirmation' value="No"className={classes.input} onChange={() => setConfirmation("No")} /><label className={classes.label}>No</label><br />
                <input type="submit" value="Remove" className={`${classes.submit} ${styles.borderRadius}`}/>
                <button className={`${classes.submit} ${styles.borderRadius}`} onClick={handleClose}>Close</button>
            </form>
        </div>
    </section>
  )
}

export default DeleteProduct
