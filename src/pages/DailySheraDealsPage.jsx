
import React from "react";
import { Link } from "react-router-dom";
import { dailyDeals } from "../assets/homeData";
import { Heart, ShoppingBag } from "lucide-react";
import { addWishlist, isWishlisted, removeWishlist } from "../utils/wishlist";

const DailySheraDealsPage = () => {
    const [wishlist, setWishlist] = React.useState([]);

    React.useEffect(() => {
        const update = () => {
            setWishlist(
                dailyDeals
                    .filter((p) => isWishlisted(p._id || p.id))
                    .map((p) => String(p._id || p.id))
            );
        };

        update();
        window.addEventListener("wishlistUpdated", update);
        return () => window.removeEventListener("wishlistUpdated", update);
    }, []);

    const toggleWishlist = (product) => {
        const id = String(product._id || product.id);

        if (isWishlisted(id)) removeWishlist(id);
        else addWishlist(product);
    };

    return (
        <section
            id="popular"
            className="w-full bg-[#f0f9fb] px-5 py-10 sm:px-8 md:py-12 lg:px-10"
        >



            <div className="mx-auto max-w-[1440px]">

                <div className="mb-8 rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-600 p-8 text-white">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest">
                        Exclusive Shopping Offers
                    </p>

                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Daily Shera Deals
                    </h1>

                    <p className="mt-3 text-sm text-white/80">
                        Discover amazing products at special prices.
                    </p>
                </div>

                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">
                        All Daily Deals
                    </h2>

                    <span className="text-sm text-gray-500">
                        {dailyDeals.length} Products
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

                    {dailyDeals.map((product) => {
                        const id = String(product._id || product.id);
                        const liked = wishlist.includes(id);

                        return (
                            <div
                                key={id}
                                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative overflow-hidden bg-gray-100">
                                    <Link to={`/daily-details/${id}`}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
                                        />
                                    </Link>

                                    <span className="absolute left-2 top-2 rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">
                                        -{product.discount}%
                                    </span>

                                    <button
                                        onClick={() => toggleWishlist(product)}
                                        className={`absolute right-2 top-2 rounded-full bg-white p-2 shadow ${liked ? "text-red-500" : "text-gray-500"
                                            }`}
                                    >
                                        <Heart
                                            size={18}
                                            fill={liked ? "currentColor" : "none"}
                                        />
                                    </button>
                                    {/* Add To Cart Button */}
                                    <button
                                        type="button"
                                        onClick={() => handleAddToCart(id)}
                                        aria-label="View product to add to cart"
                                        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition duration-300 hover:scale-110 hover:bg-teal-600 hover:text-white"
                                    >
                                        <ShoppingBag size={17} />
                                    </button>
                                </div>

                                <div className="p-3">
                                    <Link to={`/daily-details/${id}`}>
                                        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 hover:text-teal-600">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <span className="font-bold text-teal-700">
                                            ৳{product.price}
                                        </span>
                                        <span className="text-xs text-gray-400 line-through">
                                            ৳{product.oldPrice}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs font-semibold text-red-500">
                                        Save {product.discount}%
                                    </p>

                                    <Link
                                        to={`/daily-details/${id}`}
                                        className="mt-3 block rounded-lg bg-teal-600 py-2 text-center text-xs font-semibold text-white transition hover:bg-teal-700"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default DailySheraDealsPage;
