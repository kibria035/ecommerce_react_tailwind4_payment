
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Heart,
    ShoppingCart,
    ArrowLeft,
    Truck,
    RotateCcw,
} from "lucide-react";

import { rankingData } from "../assets/homeData";
import { ShopContext } from "../context/ShopContext";

import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

const TopRankDetails = () => {
    const { id } = useParams();

    const { addToCart, currency } = useContext(ShopContext);

    const product = rankingData.find(
        (item) => String(item._id || item.id) === String(id)
    );

    const [selectedColor, setSelectedColor] = useState(
        product?.color?.[0] || "black"
    );

    const [selectedSize, setSelectedSize] = useState(
        product?.sizes?.[0] || "M"
    );

    const [liked, setLiked] = useState(
        product
            ? isWishlisted(product._id || product.id)
            : false
    );

    useEffect(() => {
        if (!product) return;

        const updateWishlist = () => {
            setLiked(
                isWishlisted(product._id || product.id)
            );
        };

        updateWishlist();

        window.addEventListener(
            "wishlistUpdated",
            updateWishlist
        );

        return () => {
            window.removeEventListener(
                "wishlistUpdated",
                updateWishlist
            );
        };
    }, [product]);

    const toggleWishlist = () => {
        if (!product) return;

        const productId = String(product._id || product.id);

        if (isWishlisted(productId)) {
            removeWishlist(productId);
            setLiked(false);
        } else {
            addWishlist(product);
            setLiked(true);
        }
    };

    const handleAddToCart = () => {
        if (!product) return;

        addToCart(
            String(product._id || product.id),
            selectedColor,
            selectedSize
        );
    };

    if (!product) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                    Product Not Found
                </h2>

                <p className="mt-2 text-gray-500">
                    Sorry, this ranking product is not available.
                </p>

                <Link
                    to="/top-ranking"
                    className="mt-5 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
                >
                    Back to Top Ranking
                </Link>
            </div>
        );
    }

    const productId = String(product._id || product.id);

    return (
        <section className="w-full bg-[#f0f9fb] px-5 py-10 sm:px-8 md:py-12 lg:px-10">
            <div className="mx-auto max-w-[1200px]">

                {/* Back Button */}
                <Link
                    to="/top-ranking"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-teal-600"
                >
                    <ArrowLeft size={18} />
                    Back to Top Ranking
                </Link>

                <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

                    {/* Product Image */}
                    <div className="relative overflow-hidden rounded-xl bg-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-[350px] w-full object-cover sm:h-[450px]"
                        />

                        <span className="absolute left-4 top-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-bold text-white">
                            Top Ranking Product
                        </span>

                        <button
                            type="button"
                            onClick={toggleWishlist}
                            aria-label="Toggle wishlist"
                            className={`absolute right-4 top-4 rounded-full bg-white p-3 shadow-md transition hover:scale-110 ${liked
                                    ? "text-red-500"
                                    : "text-gray-500"
                                }`}
                        >
                            <Heart
                                size={22}
                                fill={liked ? "currentColor" : "none"}
                            />
                        </button>
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col">

                        <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
                            Top Ranking
                        </p>

                        <h1 className="mt-2 text-2xl font-bold text-gray-800 sm:text-3xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-gray-500">
                            {product.description ||
                                "High quality product with excellent features and durable quality."}
                        </p>

                        {/* Price */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="text-3xl font-bold text-teal-700">
                                {currency || "৳"}
                                {product.price}
                            </span>

                            {product.oldPrice && (
                                <span className="text-lg text-gray-400 line-through">
                                    {currency || "৳"}
                                    {product.oldPrice}
                                </span>
                            )}

                            {product.discount > 0 && (
                                <span className="rounded-md bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                                    -{product.discount}%
                                </span>
                            )}
                        </div>

                        {/* Color Selection */}
                        {product.color?.length > 0 && (
                            <div className="mt-7">
                                <h3 className="mb-3 text-sm font-bold text-gray-800">
                                    Select Color:{" "}
                                    <span className="font-normal text-teal-600">
                                        {selectedColor}
                                    </span>
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {product.color.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() =>
                                                setSelectedColor(color)
                                            }
                                            className={`rounded-lg border px-4 py-2 text-sm capitalize transition ${selectedColor === color
                                                    ? "border-teal-600 bg-teal-600 text-white"
                                                    : "border-gray-200 bg-white text-gray-700 hover:border-teal-600"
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
                                    Select Size:{" "}
                                    <span className="font-normal text-teal-600">
                                        {selectedSize}
                                    </span>
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() =>
                                                setSelectedSize(size)
                                            }
                                            className={`min-w-12 rounded-lg border px-4 py-2 text-sm font-semibold transition ${selectedSize === size
                                                    ? "border-teal-600 bg-teal-600 text-white"
                                                    : "border-gray-200 bg-white text-gray-700 hover:border-teal-600"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Stock Information */}
                        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-[#f0f9fb] p-4">
                            <div>
                                <p className="text-xs text-gray-500">
                                    Available Quantity
                                </p>
                                <p className="mt-1 font-bold text-gray-800">
                                    {product.Qty ?? "Available"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Sold
                                </p>
                                <p className="mt-1 font-bold text-gray-800">
                                    {product.sold ?? 0}
                                </p>
                            </div>
                        </div>

                        {/* Cart and Wishlist */}
                        <div className="mt-7 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
                            >
                                <ShoppingCart size={19} />
                                Add To Cart
                            </button>

                            <button
                                type="button"
                                onClick={toggleWishlist}
                                className={`flex items-center justify-center gap-2 rounded-lg border px-5 py-3 font-semibold transition ${liked
                                        ? "border-red-500 text-red-500"
                                        : "border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500"
                                    }`}
                            >
                                <Heart
                                    size={19}
                                    fill={liked ? "currentColor" : "none"}
                                />
                                Wishlist
                            </button>
                        </div>

                        {/* Delivery and Warranty */}
                        <div className="mt-7 space-y-4 border-t border-gray-100 pt-6">
                            <div className="flex items-center gap-3">
                                <Truck className="text-teal-600" size={22} />
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-800">
                                        Delivery Information
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                        {product.dalavary ||
                                            "Fast and reliable delivery service."}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <RotateCcw
                                    className="text-teal-600"
                                    size={22}
                                />
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-800">
                                        Warranty Information
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                        {product.warinty ||
                                            "Quality guaranteed."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {product.quantityInfo && (
                            <p className="mt-5 text-sm text-gray-500">
                                {product.quantityInfo}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TopRankDetails;
