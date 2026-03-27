const pool = require("../../config/db");

exports.saveOrder = (data) => {
  const query =
    "INSERT INTO orders(razorpay_order_id, amount, currency, status) VALUES($1,$2,$3,$4)";

  return pool.query(query, data);
};

exports.savePayment = (data) => {
  const query =
    "INSERT INTO payments(razorpay_order_id, razorpay_payment_id, signature, amount, status) VALUES($1,$2,$3,$4,$5)";

  return pool.query(query, data);
};

exports.updateOrderStatus = (orderId, status) => {
  return pool.query(
    "UPDATE orders SET status=$1 WHERE razorpay_order_id=$2",
    [status, orderId]
  );
};
