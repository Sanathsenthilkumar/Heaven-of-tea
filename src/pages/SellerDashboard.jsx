import React,{ useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Seller_header from '../components/sellerdashboard/Seller_header'
import Seller_body from '../components/sellerdashboard/Seller_body'


const SellerDashboard = () => {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication status via /protected route
    axios.get('http://localhost:3000/protected', { withCredentials: true })
      .then(response => {
        const userRole = response.data.role;
        if (userRole === 'seller') {
          setIsAuthenticated(true);
          setRole(userRole);
        } else if(userRole === 'admin'){
          navigate('/AdminDashboard');
        } else {
          navigate("/");  // Redirect if not authenticated as seller
        }
      })
      .catch(err => {
        navigate("/login");  // Redirect to signin if no valid session
      });
  }, [navigate]);

  // Render the dashboard only if the user is authenticated as a seller
  if (!isAuthenticated) {
    return null; // Optionally show a loading spinner until authentication is checked
  }

  return (
    <>
    <Seller_header/>
    <Seller_body/>
    </>
  )
}

export default SellerDashboard
