import { useState } from "react";
import "../style/Card.css";
function Card({
  name,
  role,
  department,
  onClick,
  onEdit,
  onDelete,
}) {
  const [showDept, setShowDept] = useState(false);
  const [isActive, setIsActive] = useState(true);

  return (
    <div
      className={`card ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <h2>{name}</h2>

      <p>{role}</p>

      {showDept && <span className="badge">{department}</span>}

      <br />
      <br />

      <span>{isActive ? "🟢 Active" : "🔴 Inactive"}</span>

      <br />
      <br />

      <button className="button"
        onClick={() => setShowDept(!showDept)}
      >
        {showDept ? "Details ▴" : "Details ▾"}
      </button>

     <button  className="button"
        onClick={() => setIsActive(!isActive)}
      >  
        Toggle Status
      </button>
        <button className="button" onClick={onEdit}>
        Edit
      </button>
      <button className="button" onClick={onDelete}>
        Delete
      </button>
      
    </div>
  );
}

export default Card;