// src/components/ScrollToTop.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // on every route change, scroll window to top-left
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
