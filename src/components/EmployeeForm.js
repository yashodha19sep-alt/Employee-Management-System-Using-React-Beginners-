import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addEmployee, updateEmployee } from "../store/employeeSlice";

function EmployeeForm({ editEmployee }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    role: "",
  });

  useEffect(() => {
    if (editEmployee) {
      setFormData(editEmployee);
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.department ||
      !formData.role
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (editEmployee) {
      dispatch(updateEmployee(formData));
    } else {
      dispatch(
        addEmployee({
          ...formData,
          id: Date.now(),
        })
      );
    }

    setFormData({
      id: "",
      name: "",
      email: "",
      department: "",
      role: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Employee Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="text"
        name="role"
        placeholder="Role"
        value={formData.role}
        onChange={handleChange}
      />

      <br />
      <br />

      <button type="submit">
        {editEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}

export default EmployeeForm;