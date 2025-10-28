import React, { useState } from 'react'
import classes from './Seller_Signup.module.css'
import styles from '../../../global.module.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Seller_Signup = () => {
  
const[username, setUsername] = useState("");
const[email, setEmail] = useState("");
const[password, setPassword] = useState("");
const[businessName, setBusinessName] = useState("");
const[businessAddress, setBusinessAddress] = useState("");
const[sellerPhoto, setSellerPhoto] = useState(null);
const[sellerDocument, setSellerDocument] = useState(null);
const nav = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append("username", username);
  formData.append("email", email);
  formData.append("password", password);
  formData.append("businessName", businessName);
  formData.append("businessAddress", businessAddress);
  formData.append("sellerPhoto", sellerPhoto); // Matches backend field
  formData.append("sellerDocument", sellerDocument);
  formData.append("role", "seller");
  try {
      const result = await axios.post("http://localhost:3000/SellerSignup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(result);
      nav("/Login");
    } catch (err) {
      console.error("Error during signup:", err);
    }
  }
  return (
    <section>
        <div className={`${classes.sellerContainer} ${styles.borderRadius}`}>
            <h2>Sign Up</h2>
            <form name='SignUpForm' className={classes.signUpForm} onSubmit={handleSubmit}>
                <label htmlFor="uname" className={classes.label}>Full name</label>
                <input type="text" name="uname" placeholder="Username" className={classes.input} onChange={(e) => setUsername(e.target.value)}/><br />
                <label htmlFor="email" className={classes.label}>Email Id</label>
                <input className={classes.input} type="email" name="email" placeholder="Email ID" onChange={(e) => setEmail(e.target.value)}/><br/>
                <label htmlFor="password" className={classes.label}>Password</label>
                <input type="password" name="password" placeholder="Password" maxLength="10" className={classes.input} onChange={(e) => setPassword(e.target.value)}/>
                <label htmlFor="bname" className={classes.label}>Business name</label>
                <input type="text" name="bname" placeholder="Business Name" className={classes.input} onChange={(e) => setBusinessName(e.target.value)}/><br />
                <label htmlFor="baddress" className={classes.label}>Business Address</label>
                <input type="text" name="baddress" placeholder="Business Address" className={classes.input} onChange={(e) => setBusinessAddress(e.target.value)}/><br />
                <label htmlFor="sellerPhoto" className={classes.label}>Upload Seller photo</label>
                <input type="file" name="sphoto" className={classes.input} accept="image/*" onChange={(e) => setSellerPhoto(e.target.files[0])}/>
                <label htmlFor="sellerDocument" className={classes.label}>Upload Aadhar card for verification</label>
                <input type="file" name='sdocument' className={classes.input} onChange={(e) => setSellerDocument(e.target.files[0])}/>
                <input type="hidden" name="role" value="seller" />
                <input type="submit" value="Submit" className={`${classes.input} ${styles.borderRadius}`}/>
            </form>
        </div>
    </section>
  )
}

export default Seller_Signup
