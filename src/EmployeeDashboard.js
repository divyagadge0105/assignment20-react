import React, { useEffect, useState } from "react";
import EmployeeListClass from "./EmployeeListClass";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", email: "", role: "Developer", active: true });
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    console.log("Employee list updated. Total:", employees.length);
  }, [employees]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.id === null) {
      setEmployees([...employees, { ...form, id: Date.now() }]);
      setMessage("Employee added successfully!");
    } else {
      setEmployees(employees.map(emp => (emp.id === form.id ? form : emp)));
      setMessage("Employee updated successfully!");
    }

    setForm({ id: null, name: "", email: "", role: "Developer", active: true });
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const handleEdit = (emp) => {
    setForm(emp);
  };

  const filteredEmployees =
    filter === "all"
      ? employees
      : employees.filter(emp => (filter === "active" ? emp.active : !emp.active));

  return (
    <div>
      <h2>Total Employees: {employees.length}</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />

        <select name="role" value={form.role} onChange={handleChange}>
          <option>Developer</option>
          <option>Tester</option>
          <option>Manager</option>
        </select>

        <label>
          <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
          Active
        </label>

        <button type="submit">{form.id ? "Update Employee" : "Add Employee"}</button>
      </form>

      {message && <p>{message}</p>}

      <div>
        {filteredEmployees.map(emp => (
          <div key={emp.id}>
            <p>{emp.name} | {emp.email} | {emp.role}</p>
            <span style={{ color: emp.active ? "green" : "red" }}>
              {emp.active ? "Active" : "Inactive"}
            </span>
            <br />
            <button onClick={() => handleEdit(emp)}>Edit</button>
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
          </div>
        ))}
      </div>

      <h2>Class Component Version (Lifecycle)</h2>
      <EmployeeListClass employees={employees} />
    </div>
  );
}

export default EmployeeDashboard;
