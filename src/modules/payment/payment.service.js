const crypto = require("crypto");
// const razorpay = require("../../config/razorpay");
const repo = require("./payment.repository");
const getRazorpayInstance = require("../../config/razorpay");
const razorpay = getRazorpayInstance();
exports.createOrder = async (amount) => {

  const options = {
    amount: amount * 100,
    currency: "INR",
    receipt: "receipt_" + Date.now()
  };
console.log('options', options);
console.log("KEY ID:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET:", process.env.RAZORPAY_SECRET);

const order = await razorpay.orders.create(options);

console.log('order', order);

  await repo.saveOrder([
    order.id,
    amount,
    order.currency,
    "CREATED"
  ]);

  return order;
};

exports.verifyPayment = async (body) => {

  const sign =
    body.razorpay_order_id + "|" + body.razorpay_payment_id;

  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(sign)
    .digest("hex");

  if (expectedSign === body.razorpay_signature) {

    await repo.savePayment([
      body.razorpay_order_id,
      body.razorpay_payment_id,
      body.razorpay_signature,
      500,
      "SUCCESS"
    ]);

    await repo.updateOrderStatus(
      body.razorpay_order_id,
      "PAID"
    );

    return true;
  }

  return false;
};

exports.handleWebhook = async (req) => {

  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  const shasum = crypto.createHmac("sha256", secret);
  shasum.update(req.body);
  const digest = shasum.digest("hex");

  const razorpaySignature =
    req.headers["x-razorpay-signature"];

  if (digest === razorpaySignature) {

    const payload = JSON.parse(req.body.toString());

    if (payload.event === "payment.captured") {

      const orderId =
        payload.payload.payment.entity.order_id;

      await repo.updateOrderStatus(orderId, "CAPTURED");
    }

    return true;
  }

  return false;
};
