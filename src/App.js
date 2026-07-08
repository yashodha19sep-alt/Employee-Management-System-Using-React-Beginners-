import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Employees from "./pages/Employees";
import Users from "./pages/Users";
import UserTypes from "./pages/UserTypes";

import { useSelector } from "react-redux";

function App() {
  const employees = useSelector(
    (state) => state.employee.employees
  );

  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <div className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />

            <Route
              path="/home"
              element={<Home totalEmployees={employees.length} />}
            />

            <Route
              path="/employees"
              element={<Employees />}
            />

            <Route
              path="/users"
              element={<Users />}
            />

            <Route
              path="/user-types"
              element={<UserTypes />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;