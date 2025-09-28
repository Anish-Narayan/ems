import React from "react";
function Profile() {
  return (
    <div>
      <h2 className="text-2xl font-bold">My Profile</h2>
      <div className="p-4 bg-white shadow mt-4 rounded">
        <p><strong>Name:</strong> Admin User</p>
        <p><strong>Email:</strong> admin@company.com</p>
        <p><strong>Role:</strong> System Administrator</p>
      </div>
    </div>
  );
}

export default Profile;
