import { Route, Routes } from "react-router";
import { HomePage } from "./pages/HomePage";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { Tracking } from "./pages/Tracking";
import { NotFoundPage } from "./pages/NotFoundPage";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<HomePage />}></Route> */}
      {/* index shortcut for path="/" */}
      <Route index element={<HomePage />}></Route>
      {/* <Route path="checkout" element={<div>test checkout route</div>}></Route>
      <Route path="orders" element={<div>test orders route</div>}></Route> */}
      {/* TAIP PAT GALIMA NAUDOTI SELF CLOSING TAGS */}
      <Route path="checkout" element={<CheckoutPage />}/>
      <Route path="orders" element={<OrdersPage/>}/>
      <Route path="tracking" element={<Tracking/>} />
      <Route path="*" element={<NotFoundPage/>} />
    </Routes>
  );
}

export default App;
