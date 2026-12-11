
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Heart,
    ShoppingBag,
    ArrowLeft,
    Truck,
    RotateCcw,
    ShieldCheck,
} from "lucide-react";



import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

export default function ProductDetailsLayout({
    product,
    backLink,
    badge,
    rankingPosition,
}) {
    const { addToCart } = useContext(ShopContext);

    const [selectedColor, setSelectedColor] = useState(
        Array.isArray(product.color) ? product.color[0] : product.color || "black"
    );

    const [selectedSize, setSelectedSize] = useState(
        Array.isArray(product.sizes) ? product.sizes[0] : product.sizes || "M"
    );

    const [liked, setLiked] = useState(false);

    const id = String(product._id || product.id);

    // Wishlist status
    useEffect(() => {
        const updateWishlist = () => {
            setLiked(isWishlisted(id));
        };

        updateWishlist();

        window.addEventListener("wishlistUpdated", updateWishlist);

        return () => {
            window.removeEventListener("wishlistUpdated", updateWishlist);
        };
    }, [id]);

    // Toggle Wishlist
    const handleWishlist = () => {
        if (isWishlisted(id)) {
            removeWishlist(id);
        } else {
            addWishlist(product);
        }

        setLiked(isWishlisted(id));
    };

    // Add To Cart
    const handleAddToCart = () => {
        if (typeof addToCart === "function") {
            addToCart(id, selectedColor, selectedSize);
        }
    };

    const colors = Array.isArray(product.color)
        ? product.color
        : [product.color || "black"];

    const sizes = Array.isArray(product.sizes)
        ? product.sizes
        : [product.sizes || "M"];

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Back Link */}
                <Link
                    to={backLink}
                    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-teal-600"
                >
                    <ArrowLeft size={18} />
                    Back to {badge}
                </Link>

                <div className="grid gap-8 rounded-2xl bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10">

                    {/* Product Image */}
                    <div className="relative overflow-hidden rounded-xl bg-gray-50">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-[320px] w-full object-contain sm:h-[450px] lg:h-[520px]"
                        />

                        <span className="absolute left-4 top-4 rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white">
                            -{product.discount}% OFF
                        </span>

                        <button
                            type="button"
                            onClick={handleWishlist}
                            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                            className={`absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 ${liked ? "text-red-500" : "text-gray-500 hover:text-red-500"
                                }`}
                        >
                            <Heart
                                size={22}
                                fill={liked ? "currentColor" : "none"}
                            />
                        </button>

                        {rankingPosition && (
                            <span className="absolute bottom-4 left-4 rounded-lg bg-yellow-400 px-4 py-2 text-sm font-black text-yellow-950 shadow">
                                TOP RANK #{rankingPosition}
                            </span>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col">

                        <span className="w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                            {product.category}
                        </span>

                        <h1 className="mt-4 text-2xl font-black leading-tight text-gray-900 sm:text-3xl">
                            {product.name}
                        </h1>

                        <p className="mt-3 text-sm leading-7 text-gray-500">
                            {product.description}
                        </p>

                        {/* Price */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="text-3xl font-black text-teal-700">
                                ৳{product.price}
                            </span>

                            <span className="text-lg text-gray-400 line-through">
                                ৳{product.oldPrice}
                            </span>

                            <span className="rounded-md bg-red-50 px-3 py-1 text-sm font-bold text-red-500">
                                Save ৳{Number(product.oldPrice) - Number(product.price)}
                            </span>
                        </div>

                        {/* Product Code */}
                        <p className="mt-4 text-sm text-gray-500">
                            Product Code: <span className="font-semibold text-gray-800">{product.Tag || id}</span>
                        </p>

                        {/* Color Selection */}
                        <div className="mt-7">
                            <h3 className="mb-3 text-sm font-bold text-gray-800">
                                Select Color: <span className="capitalize text-teal-600">{selectedColor}</span>
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        type="button"
                                        onClick={() => setSelectedColor(color)}
                                        className={`rounded-lg border px-4 py-2 text-sm capitalize transition ${selectedColor === color
                                            ? "border-teal-600 bg-teal-50 font-bold text-teal-700"
                                            : "border-gray-200 text-gray-600 hover:border-teal-400"
                                            }`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Size Selection */}
                        <div className="mt-6">
                            <h3 className="mb-3 text-sm font-bold text-gray-800">
                                Select Size: <span className="text-teal-600">{selectedSize}</span>
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => setSelectedSize(size)}
                                        className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-semibold transition ${selectedSize === size
                                            ? "border-teal-600 bg-teal-600 text-white"
                                            : "border-gray-200 text-gray-600 hover:border-teal-500"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Stock */}
                        <div className="mt-6 flex flex-wrap gap-4 text-sm">
                            <p className="text-gray-500">
                                Available: <span className="font-bold text-green-600">{product.Qty ?? 0}</span>
                            </p>

                            <p className="text-gray-500">
                                Sold: <span className="font-bold text-gray-800">{product.sold ?? 0}</span>
                            </p>
                        </div>

                        {/* Add To Cart */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-teal-700"
                        >
                            <ShoppingBag size={20} />
                            Add To Cart
                        </button>

                        {/* Wishlist */}
                        <button
                            type="button"
                            onClick={handleWishlist}
                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-4 text-sm font-bold text-gray-700 transition hover:border-red-300 hover:text-red-500"
                        >
                            <Heart
                                size={19}
                                fill={liked ? "currentColor" : "none"}
                                className={liked ? "text-red-500" : ""}
                            />
                            {liked ? "Remove from Wishlist" : "Add to Wishlist"}
                        </button>

                        {/* Delivery Information */}
                        <div className="mt-7 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <Truck size={20} className="shrink-0 text-teal-600" />
                                <span>{product.dalavary || "Cash on Delivery"}</span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <RotateCcw size={20} className="shrink-0 text-teal-600" />
                                <span>{product.warinty || "Easy Returns"}</span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <ShieldCheck size={20} className="shrink-0 text-teal-600" />
                                <span>Quality Product</span>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                            <h3 className="text-sm font-bold text-gray-800">
                                Product Information
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                {product.quantityInfo || "High quality product with excellent features and durable design."}
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
