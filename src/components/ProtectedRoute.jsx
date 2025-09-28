import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebase';

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsFetching(false);
    });
    return () => unsubscribe();
  }, []);

  if (isFetching) {
    // You can render a loading spinner here
    return <div>Loading...</div>;
  }

  if (!user) {
    // User is not logged in, redirect to login page
    return <Navigate to="/login" />;
  }
  
  // User is logged in, render the requested page
  return children;
}

export default ProtectedRoute;