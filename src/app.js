require("dotenv").config();
const express = require('express');
const app =  express();
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");
const paymentRoutes = require("./modules/payment/payment.routes");
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT

// Razorpay Webhook (RAW BODY)
app.use(
  "/api/payments/webhook",
  express.raw({ type: "application/json" })
);

app.use("/api/payments", paymentRoutes);

// After all routes
app.use(errorHandler);

const server = app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
})


