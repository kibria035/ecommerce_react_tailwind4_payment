
import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import {
    Heart,
    ShoppingCart,
    ArrowLeft,
    Truck,
    RotateCcw,
} from "lucide-react";

import { flashSale } from "../assets/homeData";
import { ShopContext } from "../context/ShopContext";

import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

const FlashDetails = () => {
    const { id } = useParams();
    const { addToCart, currency } = useContext(ShopContext);

    const product = flashSale.find(
        (item) => String(item._id || item.id) === String(id)
    );

    const [selectedColor, setSelectedColor] = useState(
        product?.color?.[0] || "black"
    );

    const [selectedSize, setSelectedSize] = useState(
        product?.sizes?.[0] || "M"
    );

    const [liked, setLiked] = useState(false);

    // Wishlist Status
    useEffect(() => {
        if (!product) return;

        const productId = String(product._id || product.id);

        const updateWishlist = () => {
            setLiked(isWishlisted(productId));
        };

        updateWishlist();

        window.addEventListener("wishlistUpdated", updateWishlist);

        return () => {
            window.removeEventListener("wishlistUpdated", updateWishlist);
        };
    }, [product]);

    if (!product) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <h2 className="text-2xl font-bold">
                    Flash Sale Product Not Found
                </h2>

                <Link
                    to="/flash-sale"
                    className="mt-4 text-teal-600 hover:underline"
                >
                    Back to Flash Sale
                </Link>
            </div>
        );
    }

    // Toggle Wishlist
    const handleWishlist = () => {
        const productId = String(product._id || product.id);

        if (isWishlisted(productId)) {
            removeWishlist(productId);
        } else {
            addWishlist(product);
        }

        setLiked(isWishlisted(productId));
    };

    // Add To Cart
    const handleAddToCart = () => {
        if (typeof addToCart === "function") {
            addToCart(
                String(product._id || product.id),
                selectedColor,
                selectedSize
            );
        }
    };

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Back Link */}
                <Link
                    to="/flash-sale"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-teal-600"
                >
                    <ArrowLeft size={18} />
                    Back to Flash Sale
                </Link>

                <div className="grid gap-8 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

                    {/* Product Image */}
                    <div className="relative overflow-hidden rounded-xl bg-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-[350px] w-full object-contain sm:h-[480px]"
                        />

                        <span className="absolute left-4 top-4 rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white">
                            {product.discount}% OFF
                        </span>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col justify-center">

                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-600">
                            Flash Sale
                        </p>

                        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-gray-500">
                            {product.description}
                        </p>

                        {/* Price */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="text-3xl font-bold text-teal-700">
                                {currency}{product.price}
                            </span>

                            <span className="text-lg text-gray-400 line-through">
                                {currency}{product.oldPrice}
                            </span>

                            <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-red-600">
                                Save {Number(product.oldPrice) - Number(product.price)}
                            </span>
                        </div>

                        <div className="my-6 border-t border-gray-100" />

                        {/* Color Selection */}
                        {product.color?.length > 0 && (
                            <div>
                                <h3 className="mb-3 text-sm font-bold text-gray-800">
                                    Select Color: <span className="capitalize text-teal-600">{selectedColor}</span>
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {product.color.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() => setSelectedColor(color)}
                                            className={`rounded-lg border px-4 py-2 text-sm capitalize ${
                                                selectedColor === color
                                                    ? "border-teal-600 bg-teal-50 text-teal-700"
                                                    : "border-gray-200"
                                            }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Selection */}
                        {product.sizes?.length > 0 && (
                            <div className="mt-6">
                                <h3 className="mb-3 text-sm font-bold text-gray-800">
                                    Select Size: {selectedSize}
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => setSelectedSize(size)}
                                            className={`h-10 min-w-12 rounded-lg border px-3 text-sm ${
                                                selectedSize === size
                                                    ? "border-teal-600 bg-teal-600 text-white"
                                                    : "border-gray-200 text-gray-700"
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Stock Information */}
                        <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
                            <p>
                                Available: <span className="font-bold text-green-600">{product.Qty ?? 0}</span>
                            </p>

                            <p>
                                Sold: <span className="font-bold text-gray-800">{product.sold ?? 0}</span>
                            </p>
                        </div>

                        {/* Add To Cart and Wishlist */}
                        <div className="mt-8 flex gap-3">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-4 font-semibold text-white transition hover:bg-teal-700"
                            >
                                <ShoppingCart size={20} />
                                Add To Cart
                            </button>

                            <button
                                type="button"
                                onClick={handleWishlist}
                                aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                                className={`rounded-xl border p-4 transition ${
                                    liked
                                        ? "border-red-200 bg-red-50 text-red-500"
                                        : "border-gray-200 text-gray-600 hover:text-red-500"
                                }`}
                            >
                                <Heart
                                    size={22}
                                    fill={liked ? "currentColor" : "none"}
                                />
                            </button>
                        </div>

                        {/* Delivery Information */}
                        <div className="mt-8 space-y-4 rounded-xl bg-gray-50 p-4">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Truck className="text-teal-600" size={21} />
                                {product.dalavary || "Enjoy Cash on Delivery"}
                            </div>

                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <RotateCcw className="text-teal-600" size={21} />
                                {product.warinty || "Easy Returns and Exchanges"}
                            </div>
                        </div>

                        {/* Product Information */}
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                            <h3 className="text-sm font-bold text-gray-800">
                                Product Information
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                {product.quantityInfo}
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default FlashDetails;
