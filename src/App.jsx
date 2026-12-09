
import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";

// Pages
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import BlogDetails from "./pages/BlogDetails";
import OrderPlace from "./pages/OrderPlace";
import Payment from "./pages/Payment";
import Order from "./pages/Order";
import { ToastContainer } from "react-toastify/unstyled";

const App = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/collection" element={<Collection />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/blog/:id"
          element={<BlogDetails />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route
          path="/place-order"
          element={<OrderPlace />}
        />

        <Route path="/payment" element={<Payment />} />

        <Route path="/order" element={<Order />} />
      </Routes>
    </>
  );
};

export default App;
