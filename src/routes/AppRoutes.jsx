import { BrowserRouter, Routes, Route } from "react-router-dom";
import Checkout from "../pages/Checkout";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Default Route */}
        <Route path="/" element={<Checkout />} />

        {/* You can add more routes later */}
        {/* <Route path="/success" element={<Success />} /> */}
        {/* <Route path="/failed" element={<Failed />} /> */}

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
