import { usePayment } from "../hooks/usePayment";

const RazorpayButton = () => {

  const { createOrder, verifyPayment } = usePayment();

  const handlePayment = async () => {

    const { data } = await createOrder(500);

    const options = {
      key: "rzp_test_S4HZ5alq61WD52",
      order_id: data.id,
      amount: data.amount,
      currency: "INR",

      handler: async (response) => {
        await verifyPayment(response);
        alert("Payment Success");
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return <button onClick={handlePayment}>Pay ₹500</button>;
};

export default RazorpayButton;
