function DepartmentFilter({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">All Departments</option>
      <option value="IT">IT</option>
      <option value="HR">HR</option>
      <option value="Engineering">Engineering</option>
      <option value="Finance">Finance</option>
    </select>
  );
}

export default DepartmentFilter;