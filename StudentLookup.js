import React, { useState } from "react";
import axios from "axios";

export default function StudentLookup({ setStudent }) {
  const [regNo, setRegNo] = useState("");
  const [reason, setReason] = useState("");
  const [studentData, setStudentData] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      setError("");
      const res = await axios.get(`http://localhost:5000/api/student/${regNo}`);
      const data = { ...res.data, reason };
      setStudentData(data);
    } catch (err) {
      setError("❌ Student not found!");
      setStudentData(null);
    }
  };

  const handleProceed = () => {
    if (studentData) setStudent(studentData);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🎓 Student ID Replacement Form</h2>
      <input
        type="text"
        placeholder="Enter Register Number (e.g. VU1001)"
        value={regNo}
        onChange={(e) => setRegNo(e.target.value)}
        style={{
          padding: "8px",
          margin: "10px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />
      <br />
      <input
        type="text"
        placeholder="Reason for losing ID"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        style={{
          padding: "8px",
          margin: "10px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />
      <br />
      <button
        onClick={handleSearch}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        🔍 Search Student
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {studentData && (
        <div style={{ marginTop: "30px", textAlign: "left", display: "inline-block" }}>
          <img
            src={studentData.photo}
            alt="Student"
            style={{ borderRadius: "10px", marginBottom: "10px" }}
          />
          <p><strong>Name:</strong> {studentData.name}</p>
          <p><strong>Reg No:</strong> {studentData.regNo}</p>
          <p><strong>SSC:</strong> {studentData.ssc}</p>
          <p><strong>Inter:</strong> {studentData.inter}</p>
          <p><strong>Section:</strong> {studentData.section}</p>
          <p><strong>Year:</strong> {studentData.year}</p>
          <p><strong>Phone:</strong> {studentData.phone}</p>
          <p><strong>Father:</strong> {studentData.father}</p>
          <p><strong>Mother:</strong> {studentData.mother}</p>
          <p><strong>Address:</strong> {studentData.address}</p>
          <p><strong>Reason for Losing ID:</strong> {studentData.reason}</p>

          <button
            onClick={handleProceed}
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Proceed to Payment 💳
          </button>
        </div>
      )}
    </div>
  );
}
