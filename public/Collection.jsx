
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    SlidersHorizontal,
    Star,
    ChevronDown,
    X,
    RotateCcw,
} from "lucide-react";

import { products } from "../assets/data";
import Breadcrums from "../components/Breadcrums";

const PRODUCTS_PER_PAGE = 10;

const categories = ["Men", "Women", "Kids"];
const subCategories = ["Topwear", "Bottomwear", "Winterwear"];

const Collection = () => {
    const maxProductPrice = Math.max(...products.map((p) => Number(p.price)));

    const [search, setSearch] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [maxPrice, setMaxPrice] = useState(maxProductPrice);
    const [sortBy, setSortBy] = useState("relevant");
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    // Category filter
    const toggleCategory = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((item) => item !== category)
                : [...prev, category]
        );
        setCurrentPage(1);
    };

    // Subcategory filter
    const toggleType = (type) => {
        setSelectedTypes((prev) =>
            prev.includes(type)
                ? prev.filter((item) => item !== type)
                : [...prev, type]
        );
        setCurrentPage(1);
    };

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {

            const matchesSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchesCategory =
                selectedCategories.length === 0 ||
                selectedCategories.includes(product.category);

            const matchesType =
                selectedTypes.length === 0 ||
                selectedTypes.includes(product.subCategory);

            const matchesPrice =
                Number(product.price) <= maxPrice;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesType &&
                matchesPrice
            );
        });

        if (sortBy === "low") {
            result.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (sortBy === "high") {
            result.sort((a, b) => Number(b.price) - Number(a.price));
        }

        return result;
    }, [
        search,
        selectedCategories,
        selectedTypes,
        maxPrice,
        sortBy,
    ]);

    // Pagination
    const totalPages = Math.ceil(
        filteredProducts.length / PRODUCTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

    const displayedProducts = filteredProducts.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE
    );

    const resetFilters = () => {
        setSearch("");
        setSelectedCategories([]);
        setSelectedTypes([]);
        setMaxPrice(maxProductPrice);
        setSortBy("relevant");
        setCurrentPage(1);
    };

    const goToPage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section
            id="collection"
            className="min-h-screen w-full bg-[#f0f9fb] px-4 py-6 sm:px-6 lg:px-8"
        >

            <Breadcrums
                paths={[
                    { name: "Collection", link: "/collection" }
                ]}
                title={products.name}
            />
            <div className="mx-auto max-w-[1500px]">

                {/* Mobile Filter Button */}
                <div className="mb-5 flex items-center justify-between lg:hidden">

                    <h2 className="text-xl font-semibold text-[#41474b]">
                        Our <span className="font-normal text-[#49c0c9]">Collection</span>
                    </h2>

                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 rounded-full bg-[#49c0c9] px-4 py-2 text-sm font-medium text-white"
                    >
                        <SlidersHorizontal size={17} />
                        Filters
                    </button>

                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-7">

                    {/* ================= FILTER SIDEBAR ================= */}
                    <aside
                        className={`h-fit rounded-xl bg-[#f0f9fb] lg:sticky lg:top-5 ${showFilters ? "block" : "hidden lg:block"
                            }`}
                    >

                        <div className="space-y-5">

                            {/* Search */}
                            <div className="relative">

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    placeholder="Search here..."
                                    className="w-full rounded-full border border-gray-100 bg-white py-3 pl-4 pr-10 text-sm text-[#41474b] outline-none transition focus:border-[#49c0c9]"
                                />

                                <Search
                                    size={19}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#41474b]"
                                />

                            </div>

                            {/* Categories */}
                            <div className="rounded-xl bg-white p-4 shadow-sm">

                                <h3 className="mb-4 text-sm font-bold text-[#41474b]">
                                    Categories
                                </h3>

                                <div className="space-y-3">

                                    {categories.map((category) => (
                                        <label
                                            key={category}
                                            className="flex cursor-pointer items-center gap-2 text-sm text-[#777]"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(category)}
                                                onChange={() => toggleCategory(category)}
                                                className="h-4 w-4 cursor-pointer accent-[#49c0c9]"
                                            />

                                            {category}
                                        </label>
                                    ))}

                                </div>

                            </div>

                            {/* Types / Subcategories */}
                            <div className="rounded-xl bg-white p-4 shadow-sm">

                                <h3 className="mb-4 text-sm font-bold text-[#41474b]">
                                    Types
                                </h3>

                                <div className="space-y-3">

                                    {subCategories.map((type) => (
                                        <label
                                            key={type}
                                            className="flex cursor-pointer items-center gap-2 text-sm text-[#777]"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedTypes.includes(type)}
                                                onChange={() => toggleType(type)}
                                                className="h-4 w-4 cursor-pointer accent-[#49c0c9]"
                                            />

                                            {type}
                                        </label>
                                    ))}

                                </div>

                            </div>

                            {/* Price Filter */}
                            <div className="rounded-xl bg-white p-4 shadow-sm">

                                <h3 className="mb-4 text-sm font-bold text-[#41474b]">
                                    Filter By Price
                                </h3>

                                <input
                                    type="range"
                                    min="0"
                                    max={maxProductPrice}
                                    step="10"
                                    value={maxPrice}
                                    onChange={(e) => {
                                        setMaxPrice(Number(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                    className="w-full cursor-pointer accent-[#49c0c9]"
                                />

                                <div className="mt-3 flex items-center justify-between text-xs text-[#858585]">
                                    <span>$0</span>
                                    <span className="font-semibold text-[#49c0c9]">
                                        Up to ${maxPrice}
                                    </span>
                                </div>

                            </div>

                            {/* Sort By */}
                            <div className="rounded-xl bg-white p-4 shadow-sm">

                                <h3 className="mb-4 text-sm font-bold text-[#41474b]">
                                    Sort By
                                </h3>

                                <div className="relative">

                                    <select
                                        value={sortBy}
                                        onChange={(e) => {
                                            setSortBy(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                        className="w-full appearance-none rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-[#858585] outline-none focus:border-[#49c0c9]"
                                    >
                                        <option value="relevant">Relevant</option>
                                        <option value="low">Low Price</option>
                                        <option value="high">High Price</option>
                                    </select>

                                    <ChevronDown
                                        size={16}
                                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                </div>

                            </div>

                            {/* Reset */}
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#49c0c9] py-2.5 text-sm font-semibold text-[#49c0c9] transition hover:bg-[#49c0c9] hover:text-white"
                            >
                                <RotateCcw size={15} />
                                Reset Filters
                            </button>

                        </div>

                    </aside>


                    {/* ================= PRODUCT CONTENT ================= */}
                    <div className="min-w-0">

                        {/* Result Heading */}
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                            <div>
                                <h2 className="text-xl font-semibold text-[#41474b]">
                                    All <span className="font-normal text-[#49c0c9]">Products</span>
                                </h2>

                                <p className="mt-1 text-xs text-[#858585]">
                                    Showing {filteredProducts.length === 0 ? 0 : startIndex + 1}–
                                    {Math.min(startIndex + PRODUCTS_PER_PAGE, filteredProducts.length)}
                                    {" "}of {filteredProducts.length} products
                                </p>
                            </div>

                            {/* Mobile close filters */}
                            {showFilters && (
                                <button
                                    type="button"
                                    onClick={() => setShowFilters(false)}
                                    className="flex items-center gap-1 text-sm text-[#858585] lg:hidden"
                                >
                                    <X size={17} />
                                    Close
                                </button>
                            )}

                        </div>

                        {/* Product Grid */}
                        {displayedProducts.length > 0 ? (

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">

                                {displayedProducts.map((product) => (

                                    <Link
                                        to={`/product/${product._id}`}
                                        key={product._id}
                                        className="group min-w-0 overflow-hidden rounded-xl bg-white shadow-[0_5px_18px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                    >

                                        {/* Image */}
                                        <div className="h-[180px] overflow-hidden rounded-t-xl bg-[#d3d3d5] sm:h-[205px] md:h-[220px]">

                                            <img
                                                src={product.image?.[0]}
                                                alt={product.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                        </div>

                                        {/* Product Information */}
                                        <div className="p-2.5">

                                            <h3 className="truncate text-[12px] font-semibold text-[#41474b] sm:text-sm">
                                                {product.name}
                                            </h3>

                                            <div className="mt-2 flex items-center justify-between gap-1">

                                                <p className="text-sm font-bold text-[#414141]">
                                                    ${Number(product.price).toFixed(2)}
                                                </p>

                                                <div className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#41474b]">
                                                    <Star
                                                        size={15}
                                                        fill="#49c0c9"
                                                        stroke="#49c0c9"
                                                    />
                                                    4.8
                                                </div>

                                            </div>

                                            <p className="mt-2 line-clamp-2 min-h-[34px] text-xs leading-[17px] text-[#858585]">
                                                {product.description}
                                            </p>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        ) : (

                            /* Empty State */
                            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl bg-white p-6 text-center">

                                <Search size={42} className="mb-4 text-[#49c0c9]" />

                                <h3 className="text-lg font-semibold text-[#41474b]">
                                    No Products Found
                                </h3>

                                <p className="mt-2 text-sm text-[#858585]">
                                    Try changing your search or filters.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-5 rounded-full bg-[#49c0c9] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#35aeb7]"
                                >
                                    Clear Filters
                                </button>

                            </div>

                        )}


                        {/* ================= PAGINATION ================= */}
                        {totalPages > 1 && (

                            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">

                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() => goToPage(currentPage - 1)}
                                    className="rounded-full bg-[#49c0c9] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#35aeb7] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (

                                    <button
                                        type="button"
                                        key={page}
                                        onClick={() => goToPage(page)}
                                        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition ${currentPage === page
                                            ? "bg-[#414141] text-white"
                                            : "bg-white text-[#41474b] hover:bg-[#49c0c9] hover:text-white"
                                            }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                                <button
                                    type="button"
                                    disabled={currentPage === totalPages}
                                    onClick={() => goToPage(currentPage + 1)}
                                    className="rounded-full bg-[#49c0c9] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#35aeb7] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>

                            </div>

                        )}

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Collection;
