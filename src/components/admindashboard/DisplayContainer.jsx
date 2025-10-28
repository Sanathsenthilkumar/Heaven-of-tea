import React,{ useState,useEffect } from 'react'
import classes from './DisplayContainer.module.css';
import axios from 'axios';

const DisplayContainer = () => {
    const [dashboardData, setDashboardData] = useState({
        totalCustomers: 0,
        totalSellers: 0,
        totalItemsSold: 0,
        totalSurveys: 0,
        totalRevenue: 0,
        todaysRevenue: 0,
        topSeller: "N/A",
        topSellingProduct: "N/A"
    });
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await axios.get('http://localhost:3000/adminDashboardOverview', { withCredentials: true });
                setDashboardData(response.data);
            } catch (error) {
                console.error("Error fetching admin dashboard data:", error);
            }
        };

        fetchDashboardData();
    }, []);

  return (
    <div className={classes.displayContainer}>
        <table className={classes.displayTable}>
            <tr>
                <td>Total Number of Customers:</td>
                <td className={classes.valueField}><span>{dashboardData.totalCustomers}</span></td>
            </tr>
            <tr>
                <td>Total Number of Sellers:</td>
                <td className={classes.valueField}><span>{dashboardData.totalSellers}</span></td>
            </tr>
            <tr>
                <td>Total Items Sold:</td>
                <td className={classes.valueField}><span>{dashboardData.totalItemsSold}</span></td>
            </tr>
            <tr>
                <td>Number of survers recieved:</td>
                <td className={classes.valueField}><span>{dashboardData.totalSurveys}</span></td>
            </tr>
            <tr>
                <td>Total Revenue:</td>
                <td className={classes.valueField}><span>{dashboardData.totalRevenue}</span></td>
            </tr>
            <tr>
                <td>Today's Revenue:</td>
                <td className={classes.valueField}><span>{dashboardData.todaysRevenue}</span></td>
            </tr>
            <tr>
                <td>Top Seller:</td>
                <td className={classes.valueField}><span>{dashboardData.topSeller}</span></td>
            </tr>
            <tr>
                <td>Top Selling Product:</td>
                <td className={classes.valueField}><span>{dashboardData.topSellingProduct}</span></td>
            </tr>
        </table>
    </div>
  )
}

export default DisplayContainer
