
import React from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingCart, ArrowLeft, ShoppingBag } from "lucide-react";

import { ShopContext } from "../context/ShopContext";
import {
    getWishlist,
    removeWishlist,
} from "../utils/wishlist";

const Wishlist = () => {
    const { addToCart, currency } = React.useContext(ShopContext);

    const [wishlist, setWishlist] = React.useState([]);

    const loadWishlist = () => {
        setWishlist(getWishlist());
    };

    React.useEffect(() => {
        loadWishlist();

        window.addEventListener("wishlistUpdated", loadWishlist);

        return () => {
            window.removeEventListener("wishlistUpdated", loadWishlist);
        };
    }, []);

    const handleRemove = (id) => {
        removeWishlist(id);
        loadWishlist();
    };

    const handleAddToCart = (product) => {
        const color = product.color?.[0] || "black";
        const size = product.sizes?.[0] || "M";

        addToCart(String(product._id || product.id), color, size);
    };

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-600 p-7 text-white sm:p-10">

                    <div className="flex items-center gap-3">
                        <Heart size={32} />
                        <h1 className="text-3xl font-bold">
                            My Wishlist
                        </h1>
                    </div>

                    <p className="mt-3 text-sm text-white/80">
                        Save your favorite products and shop them whenever you want.
                    </p>

                    <p className="mt-4 text-sm font-semibold">
                        {wishlist.length} Saved Products
                    </p>
                </div>

                {/* Empty Wishlist */}
                {wishlist.length === 0 ? (
                    <div className="rounded-2xl bg-white px-5 py-20 text-center shadow-sm">

                        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-teal-50">
                            <Heart size={38} className="text-teal-600" />
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            Your Wishlist is Empty!
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm text-gray-500">
                            You haven't saved any products yet. Explore our Daily Shera Deals and add your favorite products.
                        </p>

                        <Link
                            to="/daily-shera-deals"
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                        >
                            <ShoppingBag size={18} />
                            Explore Products
                        </Link>
                    </div>
                ) : (

                    <>
                        {/* Wishlist Header */}
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-800">
                                Saved Items
                            </h2>

                            <button
                                onClick={() => {
                                    wishlist.forEach((p) =>
                                        removeWishlist(p._id || p.id)
                                    );
                                    loadWishlist();
                                }}
                                className="text-sm font-semibold text-red-500 hover:text-red-700"
                            >
                                Clear Wishlist
                            </button>
                        </div>

                        {/* Products */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {wishlist.map((product) => {
                                const id = String(product._id || product.id);

                                return (
                                    <div
                                        key={id}
                                        className="group flex gap-4 overflow-hidden rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-lg"
                                    >

                                        <Link
                                            to={`/daily-details/${id}`}
                                            className="h-32 w-32 shrink-0 overflow-hidden rounded-lg bg-gray-100"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        </Link>

                                        <div className="flex min-w-0 flex-1 flex-col">

                                            <Link to={`/daily-details/${id}`}>
                                                <h3 className="line-clamp-2 text-sm font-bold text-gray-800 hover:text-teal-600">
                                                    {product.name}
                                                </h3>
                                            </Link>

                                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                                <span className="font-bold text-teal-700">
                                                    {currency}{product.price}
                                                </span>

                                                <span className="text-xs text-gray-400 line-through">
                                                    {currency}{product.oldPrice}
                                                </span>
                                            </div>

                                            <span className="mt-1 text-xs font-semibold text-red-500">
                                                {product.discount}% OFF
                                            </span>

                                            <div className="mt-auto flex items-center gap-2 pt-3">

                                                <button
                                                    onClick={() => handleAddToCart(product)}
                                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                                                >
                                                    <ShoppingCart size={15} />
                                                    Add to Cart
                                                </button>

                                                <button
                                                    onClick={() => handleRemove(id)}
                                                    className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50"
                                                    aria-label="Remove from wishlist"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    </>
                )}

                <Link
                    to="/daily-shera-deals"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
                >
                    <ArrowLeft size={17} />
                    Continue Shopping
                </Link>

            </div>
        </section>
    );
};

export default Wishlist;
