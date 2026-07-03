/*import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import "../style/Profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="profile-container">

          <div className="profile-card">

            <img
              src="https://i.pravatar.cc/150"
              alt="Profile"
            />

            <h2>{user?.name || "Admin"}</h2>

            <p>{user?.email || "admin@gmail.com"}</p>

            <hr />

            <div className="profile-info">
              <p><strong>Role:</strong> Administrator</p>
              <p><strong>Department:</strong> HR</p>
              <p><strong>Status:</strong> Active</p>
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;*/

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";

import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";

import "../style/Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Sanjivani Patil",
    email: "sanjivani@gmail.com",
    phone: "9876543210",
    address: "Pune",
    role: "Admin",
  });

  const handleSave = () => {
    alert("Profile Updated Successfully");
    setIsEditing(false);
  };

  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="Dashboard-container">
          <div className="profile-card">
            <h1>My Profile</h1>
            <p>Manage your profile information.</p>

            <div className="profile-icon">
              <FontAwesomeIcon icon={faCircleUser} />
            </div>

            <label>Name</label>
            <input
              type="text"
              value={profile.name}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  name: e.target.value,
                })
              }
            />

            <label>Email</label>
            <input
              type="email"
              value={profile.email}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  email: e.target.value,
                })
              }
            />

            <label>Phone</label>
            <input
              type="text"
              value={profile.phone}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  phone: e.target.value,
                })
              }
            />

            <label>Address</label>
            <input
              type="text"
              value={profile.address}
              disabled={!isEditing}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  address: e.target.value,
                })
              }
            />

            <label>Role</label>
            <input type="text" value={profile.role} disabled />

            {!isEditing ? (
              <button onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            ) : (
              <button onClick={handleSave}>
                Save Changes
              </button>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;