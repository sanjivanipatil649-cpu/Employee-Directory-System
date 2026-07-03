const API_URL = "http://localhost:3000/employees";

// GET All Employees
export async function getEmployees() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

// POST Employee
export async function addEmployee(employee) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error("Failed to add employee");
  }

  return response.json();
}
// UPDATE Employee
export async function updateEmployee(id, employee) {
  const response = await fetch(`http://localhost:3000/employees/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error("Failed to update employee");
  }

  return response.json();
}

// DELETE Employee
export async function deleteEmployee(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }
}

// Search Employee
export async function searchEmployee(name) {
  const response = await fetch(
    `${API_URL}/search?name=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    throw new Error("Search failed");
  }

  return response.json();
}

// Department Filter
export async function filterByDepartment(department) {
  const response = await fetch(
    `${API_URL}?department=${encodeURIComponent(department)}`
  );

  if (!response.ok) {
    throw new Error("Filter failed");
  }

  return response.json();
}