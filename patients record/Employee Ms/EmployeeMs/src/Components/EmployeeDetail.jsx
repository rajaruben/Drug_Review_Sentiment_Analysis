import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./car.css"; // Import your CSS file

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:3000/employee/detail/${id}`)
      .then((result) => {
        setEmployee(result.data[0]);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleLogout = () => {
    axios
      .get("http://localhost:3000/employee/logout")
      .then((result) => {
        if (result.data.Status) {
          localStorage.removeItem("valid");
          navigate("/");
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h1 className="header">Patient Management System</h1>
      <div className="employee-details">
        <img
          src={`http://localhost:3000/Images/${employee.image}`}
          alt="patient"
          className="employee-image"
        />
        <div className="info">
          <div className="field">
            <div className="field-name">DrugName:</div>
            <div className="field-value">{employee.name}</div>
          </div>
          <div className="field">
            <div className="field-name">Email:</div>
            <div className="field-value">{employee.email}</div>
          </div>
          <div className="field">
            <div className="field-name">Rating:</div>
            <div className="field-value">{employee.salary}</div>
          </div>
          <div className="field">
            <div className="field-name">Review:</div>
            <div className="field-value">{employee.address}</div>
          </div>
        </div>
        <div className="action-buttons">
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetail;
