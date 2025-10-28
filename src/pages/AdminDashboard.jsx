import React,{ useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import AdminHeader from '../components/admindashboard/AdminHeader.jsx'
import AdminBody from '../components/admindashboard/AdminBody.jsx'

const AdminDashboard = () => {

  const[isAuthenticated,setIsAuthenticated] = useState(false);
  const[role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/protected', { withCredentials: true })
    .then(response => {
      const userRole = response.data.role;
      if(userRole === 'admin'){
        setIsAuthenticated(true);
        setRole(userRole);
      }else if(userRole ==='seller'){
        navigate('/SellerDashboard');
      } else {
        navigate("/");
      }
    })
    .catch(err => {
      navigate("/login");
    })
  }, [navigate])

  if (!isAuthenticated) {
    return null; // Optionally show a loading spinner until authentication is checked
  }

  return (
    <div>
      <AdminHeader />
      <AdminBody />
    </div>
  )
}

export default AdminDashboard;
