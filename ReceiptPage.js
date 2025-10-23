import React from "react";

export default function ReceiptPage({ student }) {
  return (
    <div className="receipt">
      <h2>✅ Payment Successful</h2>
      <p>Thank you, {student.name}!</p>
      <p>Your ID reissue application has been submitted.</p>
      <p>Transaction Date: {new Date().toLocaleString()}</p>
      <button onClick={() => window.print()}>🧾 Print Receipt</button>
    </div>
  );
}
