const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const Razorpay = require("razorpay");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --------- MOCK STUDENT DATA (temporary) ----------
const students = {
  VU1001: {
    name: "Baji Babu",
    regNo: "VU1001",
    ssc: "9.5 GPA",
    inter: "940 Marks",
    section: "CSE-A",
    year: "2nd Year",
    phone: "9876543210",
    father: "Ramesh Babu",
    mother: "Lakshmi",
    address: "Guntur, Andhra Pradesh",
    photo: "https://via.placeholder.com/120"
  },
  VU1002: {
    name: "Rajesh Kumar",
    regNo: "VU1002",
    ssc: "9.2 GPA",
    inter: "910 Marks",
    section: "CSE-B",
    year: "3rd Year",
    phone: "9876501234",
    father: "Krishna Kumar",
    mother: "Savitri",
    address: "Vijayawada, Andhra Pradesh",
    photo: "https://via.placeholder.com/120"
  }
};

// ---------- API: Fetch student by regNo (POST for React) ----------
app.post("/api/student", (req, res) => {
  const { regNo } = req.body;
  const student = students[regNo];
  if (student) return res.json(student);
  return res.status(404).json({ message: "Student not found" });
});

// ---------- GET endpoint for Chrome testing ----------
app.get("/api/student/:regNo", (req, res) => {
  const regNo = req.params.regNo;
  const student = students[regNo];
  if (student) return res.json(student);
  return res.status(404).json({ message: "Student not found" });
});

// ---------- API: Create Razorpay order ----------
app.post("/api/payment", async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const options = {
      amount: 10000, // ₹100 in paise
      currency: "INR",
      receipt: "receipt#1",
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);
    res.json({ orderId: order.id });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating order");
  }
});

// ---------- Start Server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
