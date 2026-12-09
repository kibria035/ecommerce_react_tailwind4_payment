
import React, { useContext, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import {
    Star,
    Heart,
    ShoppingBag,
    Truck,
    ShieldCheck,
    Check,
    ArrowLeft,
} from "lucide-react";

import { ShopContext } from "../context/ShopContext";
import Breadcrums from "../components/Breadcrums";
import RelatedProducts from "../components/RelatedProducts";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { products, addToCart } = useContext(ShopContext);

    const product = products.find(
        (item) => String(item._id) === String(id)
    );

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [activeTab, setActiveTab] = useState("description");
    const [isFavorite, setIsFavorite] = useState(false);

    // Product not found
    if (!product) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f0f9fb] px-5 text-center">


                <p className="mt-2 text-sm text-[#858585]">
                    Sorry, this product is not available.
                </p>

                <Link
                    to="/collection"
                    className="mt-5 rounded-full bg-[#49c0c9] px-6 py-3 text-sm font-semibold text-white hover:bg-[#35aeb7]"
                >
                    Back To Collection
                </Link>

            </div>
        );
    }

    // Product images
    const productImages = Array.isArray(product.image)
        ? product.image
        : product.image
            ? [product.image]
            : [];

    // Product colors
    const productColors = product.colors || [
        "Black",
        "White",
        "Blue",
        "Red",
    ];

    // Product sizes
    const productSizes = product.sizes || ["M", "L", "XL"];

    // Color mapping
    const colorMap = {
        Black: "#171717",
        White: "#ffffff",
        Blue: "#2563eb",
        Red: "#ef4444",
        Green: "#15803d",
        Gray: "#9ca3af",
        Grey: "#9ca3af",
        Pink: "#ec4899",
        Yellow: "#eab308",
        Brown: "#92400e",
        Beige: "#d6c0a5",
        Navy: "#172554",
        Orange: "#f97316",
        Purple: "#9333ea",
    };

    const getColorName = (color) => {
        return typeof color === "object" ? color.name : color;
    };

    const getColorValue = (color) => {
        if (typeof color === "object") {
            return color.hex || color.value || "#49c0c9";
        }

        return colorMap[color] || color;
    };

    // Add product to shared cart
    const handleAddToCart = () => {
        if (!selectedColor) {
            alert("Please select a color first!");
            return;
        }

        if (!selectedSize) {
            alert("Please select a size first!");
            return;
        }

        const success = addToCart(
            product._id,
            getColorName(selectedColor),
            selectedSize
        );

        if (success) {
            alert("Product added to cart successfully!");
            navigate("/cart");
        } else {
            alert("Unable to add this product to cart.");
        }
    };

    // Product tabs
    const tabs = [
        { id: "description", label: "Description" },
        { id: "care", label: "Care Guide" },
        { id: "size", label: "Size Guide" },
    ];

    return (
        <section className="min-h-screen bg-[#f0f9fb] px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[1400px]">

                {/* Back Button */}
                <Link
                    to="/collection"
                    className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#858585] hover:text-[#49c0c9] transition"
                >
                    <ArrowLeft size={17} />
                    Back To Collection
                </Link>

                {/* Breadcrumb */}
                <Breadcrums
                    paths={[

                        { name: "Collection", link: "/collection" },
                    ]}
                    title={product.name}
                />

                {/* Product Main Section */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">

                    {/* Product Images */}
                    <div className="flex flex-col gap-3 sm:flex-row">

                        {/* Thumbnails */}
                        <div className="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:w-[75px] sm:flex-col">
                            {productImages.map((image, index) => (
                                <button
                                    type="button"
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`h-[75px] w-[65px] shrink-0 overflow-hidden rounded-lg border-2 ${selectedImage === index
                                        ? "border-[#49c0c9]"
                                        : "border-transparent"
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                        className="h-full w-full rounded-md bg-[#f0f9fb] object-cover"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="order-1 h-[380px] overflow-hidden rounded-xl bg-[#f0f9fb] sm:order-2 sm:h-[480px] sm:flex-1 lg:h-[530px]">
                            {productImages.length > 0 ? (
                                <img
                                    src={
                                        productImages[selectedImage] ||
                                        productImages[0]
                                    }
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-[#858585]">
                                    No Product Image
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col pt-1">

                        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#49c0c9]">
                            {product.category} / {product.subCategory}
                        </p>

                        <h1 className="text-2xl font-bold leading-tight text-[#414141] sm:text-3xl">
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div className="mt-4 flex items-center gap-2">
                            <div className="flex items-center gap-1 text-[#49c0c9]">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={18}
                                        fill="#49c0c9"
                                        stroke="#49c0c9"
                                    />
                                ))}
                            </div>

                            <span className="text-xs text-[#858585]">
                                (122 Reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <p className="mt-4 text-xl font-bold text-[#414141]">
                            ${Number(product.price).toFixed(2)}
                        </p>

                        {/* Description */}
                        <p className="mt-4 max-w-[450px] text-sm leading-6 text-[#858585]">
                            {product.description}
                        </p>

                        {/* Select Color */}
                        <div className="mt-6">
                            <div className="mb-3 flex items-center gap-2">
                                <h3 className="text-sm font-semibold text-[#414141]">
                                    Select Color:
                                </h3>

                                <span className="text-sm text-[#49c0c9]">
                                    {selectedColor
                                        ? getColorName(selectedColor)
                                        : "Choose a color"}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                {productColors.map((color, index) => {
                                    const colorName = getColorName(color);
                                    const colorValue = getColorValue(color);

                                    return (
                                        <button
                                            type="button"
                                            key={`${colorName}-${index}`}
                                            onClick={() => setSelectedColor(color)}
                                            title={colorName}
                                            aria-label={`Select ${colorName}`}
                                            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${getColorName(selectedColor) === colorName
                                                ? "scale-110 border-[#49c0c9]"
                                                : "border-gray-200 hover:border-[#49c0c9]"
                                                }`}
                                        >
                                            <span
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10"
                                                style={{
                                                    backgroundColor: colorValue,
                                                }}
                                            >
                                                {getColorName(selectedColor) === colorName && (
                                                    <Check
                                                        size={16}
                                                        className={
                                                            colorName.toLowerCase() === "white"
                                                                ? "text-black"
                                                                : "text-white"
                                                        }
                                                    />
                                                )}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>


                        {/* Select Size */}
                        <div className="mt-6">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-[#202b35]">
                                    Select Size
                                </h3>

                                <span className="text-xs font-medium text-[#04474c]">
                                    {selectedSize
                                        ? `Selected: ${selectedSize}`
                                        : "Choose a size"}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {productSizes.map((size) => (
                                    <button
                                        type="button"
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`flex h-10 min-w-12 items-center justify-center rounded-md border px-4 text-sm font-medium transition-all duration-300 ${selectedSize === size
                                            ? "border-[#04474c] bg-[#04474c] text-white shadow-md"
                                            : "border-[#dcebed] bg-[#e5f6f7] text-[#202b35] hover:border-[#49c0c9] hover:bg-[#49c0c9] hover:text-white"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>



                        {/* Add To Cart and Wishlist */}
                        <div className="mt-7 flex gap-3">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#49c0c9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#35aeb7]"
                            >
                                Add To Cart
                                <ShoppingBag size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsFavorite(!isFavorite)}
                                aria-label="Add to wishlist"
                                className={`flex h-12 w-14 items-center justify-center rounded-lg transition ${isFavorite
                                    ? "bg-[#49c0c9] text-white"
                                    : "bg-[#f0f9fb] text-[#41474b] hover:bg-[#dff4f6]"
                                    }`}
                            >
                                <Heart
                                    size={21}
                                    fill={isFavorite ? "currentColor" : "none"}
                                />
                            </button>
                        </div>

                        {/* Delivery */}
                        <div className="mt-6 flex items-center gap-2 text-sm text-[#41474b]">
                            <Truck size={19} />
                            Free Delivery on orders over $500
                        </div>

                        <div className="my-5 border-t border-gray-200" />

                        {/* Trust Information */}
                        <div className="space-y-3 text-xs text-[#858585]">
                            <p className="flex items-center gap-2">
                                <ShieldCheck
                                    size={16}
                                    className="text-[#49c0c9]"
                                />
                                Authenticity You Can Trust
                            </p>

                            <p>
                                Enjoy Cash on Delivery for Your Convenience
                            </p>

                            <p>
                                Easy Returns and Exchanges Within 7 Days
                            </p>
                        </div>
                    </div>
                </div>

                {/* Product Tabs */}
                <div className="mt-14 overflow-hidden rounded-lg border border-gray-200">

                    {/* Tab Navigation */}
                    <div className="flex overflow-x-auto border-b border-gray-200">
                        {tabs.map((tab) => (
                            <button
                                type="button"
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`shrink-0 border-b-2 px-5 py-4 text-sm font-medium transition ${activeTab === tab.id
                                    ? "border-[#49c0c9] text-[#41474b]"
                                    : "border-transparent text-[#858585] hover:text-[#49c0c9]"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[190px] p-4 sm:p-6">

                        {activeTab === "description" && (
                            <div>
                                <h3 className="mb-2 text-sm font-bold text-[#41474b]">
                                    Detail
                                </h3>

                                <p className="text-sm leading-6 text-[#858585]">
                                    {product.description}
                                </p>

                                <p className="mt-2 text-sm leading-6 text-[#858585]">
                                    Designed for everyday comfort and a versatile style.
                                    Perfect for your daily wardrobe and casual occasions.
                                </p>

                                <h3 className="mb-2 mt-5 text-sm font-bold text-[#41474b]">
                                    Benefit
                                </h3>

                                <ul className="list-disc space-y-2 pl-5 text-sm text-[#858585]">
                                    <li>Comfortable design for everyday use.</li>
                                    <li>Designed for modern lifestyles.</li>
                                    <li>Available in multiple sizes and colors.</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "care" && (
                            <div>
                                <h3 className="mb-3 text-sm font-bold text-[#41474b]">
                                    Product Care Guide
                                </h3>

                                <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-[#858585]">
                                    <li>Follow the garment care label before washing.</li>
                                    <li>Wash with similar colors.</li>
                                    <li>Use a gentle washing cycle when suitable.</li>
                                    <li>Avoid harsh bleach unless the care label allows it.</li>
                                    <li>Dry and iron according to garment instructions.</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === "size" && (
                            <div>
                                <h3 className="mb-3 text-sm font-bold text-[#41474b]">
                                    Available Sizes
                                </h3>

                                <p className="mb-4 text-sm text-[#858585]">
                                    Choose from the sizes available for this product.
                                </p>

                                <div className="flex flex-wrap gap-3">
                                    {productSizes.map((size) => (
                                        <div
                                            key={size}
                                            className="flex h-12 min-w-14 items-center justify-center rounded-lg border border-[#dcebed] bg-[#f0f9fb] px-4 text-sm font-semibold text-[#41474b]"
                                        >
                                            {size}
                                        </div>
                                    ))}
                                </div>

                                <p className="mt-4 text-xs text-[#858585]">
                                    Check garment measurements before ordering.
                                </p>
                            </div>
                        )}
                    </div>
                </div>


                <RelatedProducts category={product.category} />

            </div>
        </section>
    );
};

export default ProductDetails;
