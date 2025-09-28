import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase"; // Import the auth instance

function Profile() {
  // State to hold the current user object
  const [user, setUser] = useState(null);
  // State to handle the initial check
  const [loading, setLoading] = useState(true);

  // This effect sets up a listener that fires whenever the user signs in or out
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Will be the user object or null
      setLoading(false);    // The check is complete
    });

    // Cleanup: Unsubscribe from the listener when the component unmounts
    return () => unsubscribe();
  }, []); // Empty dependency array ensures this runs only once on mount

  // Handler for the sign-out button
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // The onAuthStateChanged listener will automatically update the user state to null
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  // 1. Show a loading message while checking for a user
  if (loading) {
    return <div>Loading profile...</div>;
  }

  // 2. Show the profile if a user is logged in
  if (user) {
    return (
      <div>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">My Profile</h2>
          <button
            onClick={handleSignOut}
            className="px-4 py-2 bg-red-600 text-white text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="p-4 bg-white border border-gray-200 shadow-sm mt-4">
          <p className="mb-2">
            <strong>Display Name:</strong> {user.displayName || "Test"}
          </p>
          <p className="mb-2">
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      </div>
    );
  }

  // 3. Show a message if no user is logged in
  return (
    <div>
      <h2 className="text-2xl font-bold">My Profile</h2>
      <div className="p-4 bg-white border border-gray-200 shadow-sm mt-4">
        <p>You are not signed in. Please log in to view your profile.</p>
        {/* You could add a <Link to="/login">Login</Link> component here */}
      </div>
    </div>
  );
}

export default Profile;