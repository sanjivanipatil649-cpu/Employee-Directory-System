import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import "../style/Settings.css";

function Settings() {
  const [user, setUser] = useState({});

  const [notifications, setNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirm) {
      alert("Passwords do not match");
      return;
    }

    alert("Password Updated Successfully");

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const saveSettings = () => {
    alert("Settings Saved Successfully");
  };

  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="settings-container">

          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>

          {/* Account */}

          <div className="settings-card">

            <h2>Account Information</h2>

            <div className="settings-row">
              <span><b>Name</b></span>
              <span>{user.name}</span>
            </div>

            <div className="settings-row">
              <span><b>Email</b></span>
              <span>{user.email}</span>
            </div>

          </div>

          {/* Password */}

          <div className="settings-card">

            <h2>Change Password</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="password"
                placeholder="Current Password"
                value={password.current}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    current: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="New Password"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPassword: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    confirm: e.target.value,
                  })
                }
              />

              <button type="submit">
                Update Password
              </button>

            </form>

          </div>

          {/* Preferences */}

          <div className="settings-card">

            <h2>Preferences</h2>

            <div className="toggle-row">

              <div>
                <h4>Email Notifications</h4>
                <p>Receive notifications about employees.</p>
              </div>

              <label className="switch">

                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={() =>
                    setNotifications(!notifications)
                  }
                />

                <span className="slider"></span>

              </label>

            </div>

            <hr />

            <div className="toggle-row">

              <div>
                <h4>Auto Refresh Reports</h4>
                <p>Automatically refresh report data.</p>
              </div>

              <label className="switch">

                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={() =>
                    setAutoRefresh(!autoRefresh)
                  }
                />

                <span className="slider"></span>

              </label>

            </div>

            <br />

            <button onClick={saveSettings}>
              Save Settings
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Settings;