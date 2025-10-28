import React,{ act, useState, useEffect } from 'react'
import classes from './RemoveContainer.module.css'
import axios from 'axios';

const RemoveContainer = () => {
    const [username, setUsername] = useState('');
    const [sellername, setSellername] = useState('');
    const[activeSellers, setActiveSellers] = useState(0);
    const[activeBuyers, setActiveBuyers] = useState(0);

    const deactivateUser = async () => {
        try {
            const response = await axios.post('http://localhost:3000/deactivateUser', { username }, { withCredentials: true });
            alert(response.data.message);
            setUsername('');
            fetchActiveUsers(); // Refresh active users count
        } catch (error) {
            console.error("Error deactivating user:", error);
            alert(error.response?.data?.message || "Error deactivating user");
        }
    };

    const deactivateSeller = async () => {
        try {
            const response = await axios.post('http://localhost:3000/deactivateSeller', { username: sellername }, { withCredentials: true });
            alert(response.data.message);
            setSellername('');
            fetchActiveUsers(); // Refresh active users count
        } catch (error) {
            console.error("Error deactivating seller:", error);
            alert(error.response?.data?.message || "Error deactivating seller");
        }
    };

    const fetchActiveUsers = async () => {
        try {
            const response = await axios.get('http://localhost:3000/totalActiveUsers', { withCredentials: true });
            setActiveSellers(response.data.activeSellers);
            setActiveBuyers(response.data.activeBuyers);
        } catch (error) {
            console.error("Error fetching active users:", error);
        }
    };
    useEffect(() => {
        fetchActiveUsers();
    }, []);
  return (
    <div className={classes.removeContainer}>
        <div className={classes.deactivateUserContainer}>
            <label htmlFor="username" className={classes.label}>Deactivate User:</label>
            <div className={classes.inputGroup}>
                <input type="text" name='username' placeholder='Username' className={classes.input} onChange={(e) => setUsername(e.target.value)}/>
                <button className={classes.button} onClick={deactivateUser}>Done</button>
            </div>
        </div>
        <div className={classes.deactivateSellerContainer}>
            <label htmlFor="sellername" className={classes.label}>Deactivate Seller:</label>
            <div className={classes.inputGroup}>
                <input type="text" name='sellername' placeholder='Sellername' className={classes.input} onChange={(e) => setSellername(e.target.value)}/>
                <button className={classes.button} onClick={deactivateSeller}>Done</button>
            </div>
        </div>
        <div className={classes.activeSellersContainer}>
            <label htmlFor="sellername" className={classes.label}>Total number of Active Sellers:</label>
            <p>{activeSellers}</p>
        </div>
        <div className={classes.activeUsersContainer}>
            <label htmlFor="sellername" className={classes.label}>Total number of Active Buyer:</label>
            <p>{activeBuyers}</p>
        </div>
    </div>
  )
}

export default RemoveContainer
