import "../style/Sidebar.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useNavigate } from "react-router-dom";

import {
  faContactBook,
  faBuilding,
  faSquarePollVertical,
  faGear,
  faCircleUser,
  faRightFromBracket
} from "@fortawesome/free-solid-svg-icons";

function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    alert("Logged Out Successfully");

    navigate("/login");

  };

  return (

    <aside className="sidebar">

      <h2>Dashboard</h2>

      <ul>

        <li
          onClick={() => navigate("/add-employee")}
        >
          <FontAwesomeIcon icon={faContactBook} />
          <span>Add Employee</span>
        </li>

        <li
          onClick={() => navigate("/dashboard")}
        >
          <FontAwesomeIcon icon={faBuilding} />
          <span>Employees</span>
        </li>

        <li
          onClick={() => navigate("/reports")}
        >
          <FontAwesomeIcon icon={faSquarePollVertical} />
          <span>Reports</span>
        </li>
           
           <li>
            <a
              href="/profile"
                    onClick={(e) => {
                e.preventDefault();
                navigate("/profile");
                  }}
                >
                <FontAwesomeIcon icon={faCircleUser} />
                  <span>Profile</span>
                  </a>
                    </li>

<li>
  <a
    href="/settings"
    onClick={(e) => {
      e.preventDefault();
      navigate("/settings");
    }}
  >
    <FontAwesomeIcon icon={faGear} />
    <span>Settings</span>
  </a>
</li>

        <li onClick={handleLogout}>

          <FontAwesomeIcon icon={faRightFromBracket} />

          <span>Logout</span>

        </li>
        
      </ul>

    </aside>

  );

}

export default Sidebar;
