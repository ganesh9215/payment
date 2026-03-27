import { api } from "../store/api";

export const usePayment = () => {

  const createOrder = (amount) =>
    api.post("/payments/create-order", { amount });

  const verifyPayment = (data) =>
    api.post("/payments/verify", data);

  return { createOrder, verifyPayment };
};
