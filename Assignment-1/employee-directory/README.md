# Employee Directory

## Project Overview

Employee Directory is a responsive, browser-based web application for adding,
viewing, and deleting employee records. It is built with plain HTML, CSS, and
JavaScript, without a backend or external framework.

Employee records are stored only in a JavaScript array in the current browser
session. Refreshing or closing the page clears the employee list.

## Features

- Responsive two-column desktop layout that adapts to smaller screens
- Employee form with name, email, department, and salary fields
- HTML5 and JavaScript form validation
- Dynamic employee card rendering
- Employee deletion with immediate list updates
- Clear success and error status messages
- Professional corporate styling and card hover effects

## Folder Structure

```text
employee-directory/
|-- index.html
|-- style.css
|-- script.js
`-- README.md
```

- `index.html` contains the page structure and employee form.
- `style.css` contains the responsive layout and visual design.
- `script.js` manages validation, employee records, rendering, and deletion.
- `README.md` documents setup and testing instructions.

## How to Run

### Option 1: Open Directly

1. Open `index.html` in a modern browser.

### Option 2: Use a Local Server

1. Open the project in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Use the local address shown by Live Server in your browser.

No package installation or build step is required.

## Validation Rules

| Field | Validation rule | Error message |
|---|---|---|
| Employee Name | Required and cannot contain only whitespace | `Employee name cannot be empty.` |
| Email | Required and must use a valid email format | `Please enter a valid email address.` |
| Department | Required and cannot contain only whitespace | `Department cannot be empty.` |
| Salary | Required, numeric, and greater than zero | `Salary must be greater than zero.` |

The form also uses HTML5 attributes such as `required`, `type="email"`,
`type="number"`, `min="0.01"`, and `step="0.01"`.

## Testing Steps

1. Open `index.html` in a browser.
2. Confirm that the page initially displays **No employees added yet**.
3. Submit the empty form and confirm that an appropriate validation message
   appears.
4. Enter a name with no email, department, or salary and verify that email is
   flagged first.
5. Test invalid emails, such as `employee@`, `@example.com`, and `employee`.
6. Enter a valid email and leave department or salary empty.
7. Enter `0` or a negative salary and verify that it is rejected.
8. Enter valid values for all fields and select **Add Employee**.
9. Confirm that the employee card appears in the employee list.
10. Confirm that all form fields are cleared after submission.
11. Select **Delete** on an employee card and verify that the employee is
    removed.
12. Resize the browser window to verify that the layout adapts to mobile and
    desktop sizes.
13. Refresh the browser and verify that in-memory employees are cleared.

## Future Improvements

- Add browser local-storage persistence
- Add employee search and filtering
- Add employee editing functionality
- Add sorting by name, department, or salary
- Add pagination for large directories
- Add confirmation dialogs before deletion
- Add a backend API and database
- Add automated unit and browser tests
