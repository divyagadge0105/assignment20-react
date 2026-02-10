import React, { Component } from "react";

class EmployeeListClass extends Component {
  componentDidMount() {
    console.log("EmployeeListClass Mounted");
  }

  componentDidUpdate(prevProps) {
    if (prevProps.employees.length !== this.props.employees.length) {
      console.log("Employee list updated in Class Component");
    }
  }

  componentWillUnmount() {
    console.log("EmployeeListClass Unmounted");
  }

  render() {
    return (
      <div>
        {this.props.employees.map(emp => (
          <div key={emp.id}>
            <p>
              {emp.name} - {emp.role} -{" "}
              <span style={{ color: emp.active ? "green" : "red" }}>
                {emp.active ? "Active" : "Inactive"}
              </span>
            </p>
          </div>
        ))}
      </div>
    );
  }
}

export default EmployeeListClass;
