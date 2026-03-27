const service = require("./payment.service");
const {successResponse} = require('../../utils/response')
exports.createOrder = async (req, res,next) => {
try {
    const { amount } = req.body;
    console.log('amount', amount);
    
  const order = await service.createOrder(amount);

    return successResponse(res, "Order Created", order);
//   res.json(order);
} catch (error) {
     console.log(error);
   next(error) 
}
  
};

exports.verifyPayment = async (req, res, next) => {

try {
      const isValid = await service.verifyPayment(req.body);
      if (isValid) {
    // res.json({ message: "Payment Verified" });
    return successResponse(res, "Payment Verified");
  } else {
    res.status(400).json({ message: "Invalid Payment" });
  }
} catch (error) {
    next(error);
}

};

exports.webhook = async (req, res, next) => {
try {
    const status = await service.handleWebhook(req);

  if (status) {
    res.json({ status: "ok" });
  } else {
    res.status(400).send("Invalid Webhook");
  }
} catch (error) {
     next(error);
}
  
};
