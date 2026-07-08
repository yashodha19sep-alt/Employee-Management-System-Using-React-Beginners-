import { useSelector, useDispatch } from "react-redux";
import { deleteEmployee } from "../store/employeeSlice";

function EmployeeTable({ editData }) {
  const dispatch = useDispatch();

  const employees = useSelector(
    (state) => state.employee.employees
  );

  return (
    <div>
      <h2>Employee List</h2>

      <table border="1" cellPadding="10" cellSpacing="0.5" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Employees Found
              </td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>{employee.role}</td>
                <td>
                  <button onClick={() => editData(employee)}>
                    Edit
                  </button>

                  <button
                    onClick={() => dispatch(deleteEmployee(employee.id))}
                    style={{ marginLeft: "10px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;