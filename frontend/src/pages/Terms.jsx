import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import "../style/Terms.css";

function Terms() {
  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="terms-container">
            <div className="terms-cards">
          <h1>Terms of Use</h1>

          <div className="terms-card">

            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Employee Directory System, you agree
              to comply with these Terms of Use.
            </p>

            <h2>2. User Responsibilities</h2>
            <p>
              Users are responsible for maintaining the confidentiality of
              their login credentials and for all activities performed under
              their account.
            </p>

            <h2>3. Employee Data</h2>
            <p>
              Employee information should be accurate, complete, and used only
              for organizational purposes.
            </p>

            <h2>4. Privacy</h2>
            <p>
              Personal information is stored securely and is only accessible
              to authorized users.
            </p>

            <h2>5. Restrictions</h2>
            <ul>
              <li>No unauthorized access.</li>
              <li>No modification of system data.</li>
              <li>No misuse of employee information.</li>
              <li>No sharing of confidential information.</li>
            </ul>

            <h2>6. Changes</h2>
            <p>
              We reserve the right to update these Terms of Use at any time
              without prior notice.
            </p>

            <h2>7. Contact</h2>
            <p>
              For any questions regarding these terms, please contact the
              system administrator.
            </p>
           </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Terms;