const router = require("express").Router();
const controller = require("./payment.controller");

router.post("/create-order", controller.createOrder);
router.post("/verify", controller.verifyPayment);
router.post("/webhook", controller.webhook);

module.exports = router;
