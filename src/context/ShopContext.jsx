
import React, {
  createContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import { products } from "../assets/data";

export const ShopContext = createContext(null);

// Get saved cart from localStorage
const getSavedCart = () => {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem("cartItems") || "{}"
    );

    return savedCart &&
      typeof savedCart === "object" &&
      !Array.isArray(savedCart)
      ? savedCart
      : {};
  } catch {
    return {};
  }
};

const ShopContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [cartItems, setCartItems] = useState(getSavedCart);

  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(true);
  const [paymentToggle, setPaymentToggle] = useState(true);

  // Default payment method
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Billing information
  const [billingInfo, setBillingInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Shipping information
  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    zip: "",
  });

  // Order information
  const [order, setOrder] = useState(null);

  const currency = "$";

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product to cart
  const addToCart = (itemId, color, size) => {
    if (!itemId || !color || !size) {
      return false;
    }

    const productExists = products.some(
      (product) =>
        String(product._id) === String(itemId)
    );

    if (!productExists) {
      return false;
    }

    setCartItems((previousCart) => {
      const updatedCart = { ...previousCart };

      const productVariants = {
        ...(updatedCart[itemId] || {}),
      };

      const colorVariants = {
        ...(productVariants[color] || {}),
      };

      colorVariants[size] =
        (Number(colorVariants[size]) || 0) + 1;

      productVariants[color] = colorVariants;
      updatedCart[itemId] = productVariants;

      return updatedCart;
    });

    return true;
  };

  // Get cart products
  const cartData = products.flatMap((product) => {
    const variants = cartItems[product._id];

    if (!variants) return [];

    return Object.entries(variants).flatMap(
      ([color, sizes]) =>
        Object.entries(sizes).map(([size, quantity]) => ({
          ...product,
          color,
          size,
          quantity: Number(quantity),
        }))
    );
  }).filter((item) => item.quantity > 0);

  // Calculate cart amount
  const getCartAmount = () => {
    return cartData.reduce(
      (total, item) =>
        total +
        Number(item.price || 0) * item.quantity,
      0
    );
  };

  // Calculate cart count
  const getCartCount = () => {
    return cartData.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // Update product quantity
  const updateQuantity = (
    itemId,
    color,
    size,
    quantity
  ) => {
    setCartItems((previousCart) => {
      const updatedCart = { ...previousCart };

      const productVariants = {
        ...(updatedCart[itemId] || {}),
      };

      const colorVariants = {
        ...(productVariants[color] || {}),
      };

      if (!(size in colorVariants)) {
        return previousCart;
      }

      if (Number(quantity) <= 0) {
        delete colorVariants[size];
      } else {
        colorVariants[size] = Number(quantity);
      }

      if (Object.keys(colorVariants).length > 0) {
        productVariants[color] = colorVariants;
      } else {
        delete productVariants[color];
      }

      if (Object.keys(productVariants).length > 0) {
        updatedCart[itemId] = productVariants;
      } else {
        delete updatedCart[itemId];
      }

      return updatedCart;
    });
  };

  // Price calculations
  const subtotal = getCartAmount();

  const delivery_charges =
    subtotal === 0 || subtotal >= 500 ? 0 : 10;

  const totalPrice = subtotal + delivery_charges;

  // Place order after payment validation
  const placeOrder = (paymentInfo = {}) => {
    if (cartData.length === 0) {
      return {
        success: false,
        message: "Your shopping cart is empty!",
      };
    }

    // Validate billing information
    if (
      !billingInfo.name.trim() ||
      !billingInfo.email.trim() ||
      !billingInfo.phone.trim()
    ) {
      return {
        success: false,
        message: "Please complete your billing information.",
      };
    }

    // Validate shipping information
    if (
      !shippingInfo.address.trim() ||
      !shippingInfo.city.trim() ||
      !shippingInfo.zip.trim()
    ) {
      return {
        success: false,
        message: "Please complete your shipping information.",
      };
    }

    // Payment information
    const selectedPaymentMethod =
      paymentInfo.paymentMethod ||
      (paymentMethod === "cod"
        ? "Cash on Delivery"
        : "Debit Card");

    // Create new order
    const newOrder = {
      orderNumber: Math.floor(
        100000 + Math.random() * 900000
      ),

      paymentMethod: selectedPaymentMethod,

      // Store safe card details only
      cardLast4: paymentInfo.cardLast4 || "",
      cardHolder: paymentInfo.cardHolder || "",

      billingInformation: { ...billingInfo },

      shippingInformation: { ...shippingInfo },

      products: cartData.map((item) => ({
        ...item,
      })),

      subtotal,
      shippingFee: delivery_charges,
      totalPrice,

      orderDate: new Date().toLocaleString(),

      status:
        selectedPaymentMethod === "Cash on Delivery"
          ? "Pending"
          : "Paid",
    };

    // Save order
    setOrder(newOrder);

    // Clear cart after successful order creation
    setCartItems({});

    return {
      success: true,
      message: "Your order has been placed successfully!",
      order: newOrder,
    };
  };

  const value = {
    navigate,
    products,

    search,
    setSearch,

    currency,

    cartItems,
    setCartItems,
    cartData,

    addToCart,
    updateQuantity,
    getCartAmount,
    getCartCount,

    subtotal,
    delivery_charges,
    totalPrice,

    billingToggle,
    setBillingToggle,

    shippingToggle,
    setShippingToggle,

    paymentToggle,
    setPaymentToggle,

    billingInfo,
    setBillingInfo,

    shippingInfo,
    setShippingInfo,

    paymentMethod,
    setPaymentMethod,

    order,
    setOrder,

    placeOrder,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
export { ShopContextProvider };
