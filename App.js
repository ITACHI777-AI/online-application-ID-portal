import React, { useState } from "react";
import StudentLookup from "./components/StudentLookup";
import PaymentPage from "./components/PaymentPage";
import ReceiptPage from "./components/ReceiptPage";
import "./styles.css";

export default function App() {
  const [student, setStudent] = useState(null);
  const [paymentDone, setPaymentDone] = useState(false);

  return (
    <div className="container">
      <h1 className="header">Vignan University</h1>
      {!student && <StudentLookup setStudent={setStudent} />}
      {student && !paymentDone && (
        <PaymentPage student={student} setPaymentDone={setPaymentDone} />
      )}
      {paymentDone && <ReceiptPage student={student} />}
    </div>
  );
}
