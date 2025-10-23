import React from "react";

export default function PaymentPage({ student, setPaymentDone }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Scan to Pay 📱</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Register No:</strong> {student.regNo}</p>
      <p><strong>Amount:</strong> ₹100</p>

      <img
        src="/qr.png"
        alt="PhonePe QR Code"
        style={{
          width: "250px",
          height: "250px",
          border: "3px solid #333",
          borderRadius: "10px",
          marginTop: "20px",
        }}
      />

      <p style={{ marginTop: "15px" }}>
        Scan this QR code using <strong>PhonePe / Google Pay / Paytm</strong> to make your payment.
      </p>

      <button
        onClick={() => setPaymentDone(true)}
        style={{
          marginTop: "25px",
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        ✅ I’ve Paid, Continue
      </button>
    </div>
  );
}
