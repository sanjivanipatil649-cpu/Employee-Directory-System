import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import "../style/About.css";

function About() {
  return (
    <>
      <Navbar />

      <div className="layout">

        <Sidebar />

        <div className="about-container">

          <h1>About Employee Management System</h1>

          <p>
            The Employee Management System is a web application
            developed using the MERN Stack to manage employee
            information efficiently.
          </p>

          <div className="about-card">

            <h2>Key Features</h2>

            <ul>
              <li>✔ Add Employee</li>
              <li>✔ Update Employee</li>
              <li>✔ Delete Employee</li>
              <li>✔ Search Employee</li>
              <li>✔ Department Filter</li>
              <li>✔ Dashboard Reports</li>
              <li>✔ User Profile</li>
              <li>✔ Settings</li>

            </ul>

          </div>

          <div className="about-grid">

            <div className="about-box">
              <h3>Frontend</h3>
              <p>React.js, React Router, CSS, Font Awesome</p>
            </div>

            <div className="about-box">
              <h3>Backend</h3>
              <p>Node.js, Express.js, REST API</p>
            </div>

            <div className="about-box">
              <h3>Database</h3>
              <p>MongoDB Atlas stores employee records securely.</p>
            </div>

            <div className="about-box">
              <h3>Purpose</h3>
              <p>
                Manage employees, generate reports, monitor departments,
                and simplify HR operations.
              </p>
            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default About;