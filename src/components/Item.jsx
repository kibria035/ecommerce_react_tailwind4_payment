
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

const Item = ({ product }) => {
    const [hovered, setHovered] = useState(false);

    const handleViewDetails = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const productImage = Array.isArray(product.image)
        ? product.image[hovered && product.image.length > 1 ? 1 : 0]
        : product.image;

    return (
        <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#49c0c9]/40 hover:shadow-[0_15px_35px_rgba(4,71,76,0.12)]">

            {/* Image Section */}
            <Link
                to={`/product/${product._id}`}
                onClick={handleViewDetails}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative block overflow-hidden bg-[#f0f8f8] p-5"
            >
                <div className="flex h-[220px] items-center justify-center sm:h-[235px]">
                    <img
                        src={productImage || ""}
                        alt={product.name || "Product"}
                        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                </div>

                {/* Category Badge */}
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#04474c] shadow-sm">
                    {product.category}
                </span>

                {/* Image Hover Overlay */}
                <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#04474c] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={19} />
                </div>
            </Link>

            {/* Product Details */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">

                <Link
                    to={`/product/${product._id}`}
                    onClick={handleViewDetails}
                >
                    <h4 className="line-clamp-1 text-base font-bold text-[#202b35] transition-colors duration-300 hover:text-[#04474c]">
                        {product.name}
                    </h4>
                </Link>

                <p className="mt-2 line-clamp-2 min-h-[40px] text-sm leading-5 text-gray-500">
                    {product.description}
                </p>

                {/* Price and Button */}
                <div className="mt-auto pt-5">
                    <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4">
                        <span className="text-xs font-medium text-gray-400">
                            Price
                        </span>

                        <h5 className="text-xl font-extrabold text-[#04474c]">
                            ${product.price}.00
                        </h5>
                    </div>

                    <Link
                        to={`/product/${product._id}`}
                        onClick={handleViewDetails}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#04474c] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#49c0c9] hover:shadow-md"
                    >
                        <ShoppingBag size={17} />
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Item;


