// Employee Directory
// Employees are kept only in memory and disappear when the page is refreshed.

const employeeForm = document.getElementById("employee-form");
const employeeList = document.getElementById("employee-list");
const emptyMessage = document.getElementById("empty-message");
const directoryStatus = document.getElementById("directory-status");

const employees = [];
let nextEmployeeId = 1;

/**
 * Get a form field by ID.
 */
function getField(fieldId) {
  return document.getElementById(fieldId);
}

/**
 * Create and show a status message for the user.
 */
function setStatus(message, isError = false) {
  if (directoryStatus) {
    directoryStatus.textContent = message;
    directoryStatus.classList.toggle("error-message", isError);
  }
}

/**
 * Validate all employee fields and show one clear error at a time.
 * Custom validity messages make browser validation consistent and user-friendly.
 */
function validateEmployee(name, email, department, salary) {
  const nameField = getField("employee-name");
  const emailField = getField("employee-email");
  const departmentField = getField("employee-department");
  const salaryField = getField("employee-salary");

  nameField?.setCustomValidity("");
  emailField?.setCustomValidity("");
  departmentField?.setCustomValidity("");
  salaryField?.setCustomValidity("");

  if (!name) {
    nameField?.setCustomValidity("Employee name cannot be empty.");
    nameField?.reportValidity();
    nameField?.focus();
    return "Employee name cannot be empty.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailField?.setCustomValidity("Please enter a valid email address.");
    emailField?.reportValidity();
    emailField?.focus();
    return "Please enter a valid email address.";
  }

  if (!department) {
    departmentField?.setCustomValidity("Department cannot be empty.");
    departmentField?.reportValidity();
    departmentField?.focus();
    return "Department cannot be empty.";
  }

  if (!Number.isFinite(salary) || salary <= 0) {
    salaryField?.setCustomValidity("Salary must be greater than zero.");
    salaryField?.reportValidity();
    salaryField?.focus();
    return "Salary must be greater than zero.";
  }

  return "";
}

/**
 * Display all employees as card-style list items.
 */
function renderEmployees() {
  if (!employeeList) {
    return;
  }

  employeeList.replaceChildren();

  employees.forEach((employee) => {
    const card = document.createElement("li");
    card.className = "employee-card";

    const name = document.createElement("strong");
    name.textContent = employee.name;
    card.appendChild(name);

    const email = document.createElement("span");
    email.textContent = employee.email;
    card.appendChild(email);

    const department = document.createElement("span");
    department.textContent = employee.department;
    card.appendChild(department);

    if (employee.salary !== null) {
      const salary = document.createElement("span");
      salary.textContent = `Salary: ${employee.salary.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2
      })}`;
      card.appendChild(salary);
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.employeeId = String(employee.id);
    deleteButton.setAttribute(
      "aria-label",
      `Delete ${employee.name}`
    );
    card.appendChild(deleteButton);

    employeeList.appendChild(card);
  });

  if (emptyMessage) {
    emptyMessage.hidden = employees.length > 0;
  }

  if (directoryStatus && employees.length === 0) {
    setStatus("");
  }
}

/**
 * Add an employee and then clear the form.
 */
employeeForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameField = getField("employee-name");
  const emailField = getField("employee-email");
  const departmentField = getField("employee-department");
  const salaryField = getField("employee-salary");

  const name = nameField?.value.trim() || "";
  const email = emailField?.value.trim() || "";
  const department = departmentField?.value.trim() || "";
  const salary = salaryField ? Number(salaryField.value) : NaN;

  const validationError = validateEmployee(
    name,
    email,
    department,
    salary
  );

  if (validationError) {
    setStatus(validationError, true);
    return;
  }

  employees.push({
    id: nextEmployeeId++,
    name,
    email,
    department,
    salary
  });

  renderEmployees();
  employeeForm.reset();
  setStatus(`${name} was added to the employee directory.`);
  nameField?.focus();
});

/**
 * Delete an employee using event delegation.
 */
employeeList?.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-employee-id]");

  if (!deleteButton) {
    return;
  }

  const employeeId = Number(deleteButton.dataset.employeeId);
  const employeeIndex = employees.findIndex(
    (employee) => employee.id === employeeId
  );

  if (employeeIndex === -1) {
    return;
  }

  const [deletedEmployee] = employees.splice(employeeIndex, 1);
  renderEmployees();
  setStatus(`${deletedEmployee.name} was removed from the employee directory.`);
});

renderEmployees();
