import { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

function Employees() {
  const [editEmployee, setEditEmployee] = useState(null);

  const editData = (employee) => {
    setEditEmployee(employee);
  };

  return (
    <div>
     

      <EmployeeForm editEmployee={editEmployee} />

      <EmployeeTable editData={editData} />
    </div>
  );
}

export default Employees;