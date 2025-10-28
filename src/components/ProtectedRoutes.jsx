import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function ProtectedRoutes({ element }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const location = useLocation();

  useEffect(() => {
    axios.get('http://localhost:3000/protected', { withCredentials: true })
      .then((response) => {
        setIsAuthenticated(true);
      })
      .catch((error) => {
        setIsAuthenticated(false);
      });
  }, [location.pathname]); // <-- re-run when path changes

  if (isAuthenticated === null) return null; // or a loading spinner

  if (!isAuthenticated) return <Navigate to="/login" />;

  return element;
}

export default ProtectedRoutes;
