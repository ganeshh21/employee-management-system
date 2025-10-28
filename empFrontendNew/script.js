const API_URL = "http://localhost:8080/api/employees";

const form = document.getElementById("employeeForm");
const tableBody = document.querySelector("#employeeTable tbody");
const nameInput = document.getElementById("name");
const deptInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");
const empIdInput = document.getElementById("empId");

// Load all employees on page load
window.onload = loadEmployees;

async function loadEmployees() {
  const res = await fetch(API_URL);
  const employees = await res.json();

  tableBody.innerHTML = "";
  employees.forEach((emp) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td>${emp.salary}</td>
      <td>
        <button class="edit" onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.department}', ${emp.salary})">Edit</button>
        <button class="delete" onclick="deleteEmployee(${emp.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const employee = {
    name: nameInput.value,
    department: deptInput.value,
    salary: parseFloat(salaryInput.value),
  };

  if (empIdInput.value) {
    // Update
    await fetch(`${API_URL}/${empIdInput.value}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    });
  } else {
    // Add
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    });
  }

  form.reset();
  empIdInput.value = "";
  loadEmployees();
});

async function deleteEmployee(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadEmployees();
}

function editEmployee(id, name, department, salary) {
  empIdInput.value = id;
  nameInput.value = name;
  deptInput.value = department;
  salaryInput.value = salary;
}
