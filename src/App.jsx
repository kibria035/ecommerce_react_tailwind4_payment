
import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";

// Pages
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import SingleBlogs from "./pages/SingleBlogs";
import OrderPlace from "./pages/OrderPlace";
import Payment from "./pages/Payment";
import Order from "./pages/Order";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Testimonials from "./pages/Testimonials";
import { ToastContainer } from "react-toastify/unstyled";
import OrderTracking from "./pages/OrderTracking";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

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
          element={<SingleBlogs />}
        />
        <Route
          path="/blog"
          element={<Blog />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route
          path="/place-order"
          element={<OrderPlace />}
        />

        <Route path="/payment" element={<Payment />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        // Inside your Routes:
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/order" element={<Order />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
