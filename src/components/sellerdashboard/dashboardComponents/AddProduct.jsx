import React, { useState } from 'react'
import classes from './AddProduct.module.css'
import styles from '../../../global.module.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const AddProduct = () => {

  const Navigate = useNavigate();
  const[productName, setProductName] = useState('');
  const[productPrice, setProductPrice] = useState('');
  const[productCount, setProductCount] = useState('');
  const[productPhoto, setProductPhoto] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("productName", productName);
    formData.append("productPrice", productPrice);
    formData.append("productCount", productCount);
    formData.append("productPhoto", productPhoto);

    try{
      const result = await axios.post("http://localhost:3000/addProducts", formData, {
        withCredentials: true,
        headers : { "Content-Type": "multipart/form-data" },
      });
      console.log(result);
      Navigate('/SellerDashBoard')
    } catch (err) {
      console.log("Error occured while adding product: ", err);
    }
  }

  const handleClose = (e) => {
    e.preventDefault();
    Navigate('/SellerDashBoard');
  }
  return (
    <div className={`${classes.addContainer} ${styles.borderRadius}`}>
      <form className={classes.addProdForm} onSubmit={handleSubmit}>
        <p>Enter product details:</p><hr className={classes.headerRuler} />
        <label htmlFor="prod-name" className={classes.label}>Enter product name: </label><br />
        <input type="text" name='prod-name' placeholder='Product name' className={classes.input} onChange={(e) => setProductName(e.target.value)}/><br />
        <label htmlFor="prod-price" className={classes.label}>Enter product price: </label><br />
        <input type="number" name='prod-price' placeholder='Product price' className={classes.input} onChange={(e) => setProductPrice(e.target.value)}/><br />
        <label htmlFor="prod-count" className={classes.label}>Enter number of products: </label><br />
        <input type="number" name='prod-count' placeholder='Product count' className={classes.input} onChange={(e) => setProductCount(e.target.value)}/><br />
        <label htmlFor="prod-image" className={classes.label}>Upload product picture: </label><br />
        <input type="file" accept="image/*" className={classes.input} onChange={(e) => setProductPhoto(e.target.files[0])}/><br />
        <input type="submit" value="Add" className={`${classes.submit} ${styles.borderRadius}`} />
        <button className={`${classes.close} ${styles.borderRadius}`}  onClick={handleClose}>Close</button>
      </form>
    </div>
  )
}

export default AddProduct
