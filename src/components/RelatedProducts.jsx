
import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import Item from "./Item";
import { ShopContext } from "../context/ShopContext";

const RelatedProducts = ({ category }) => {
    const { products } = useContext(ShopContext);
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            let filtered = products.slice();
            filtered = filtered.filter(
                (item) => category === item.category
            );

            setRelatedProducts(filtered.slice(0, 5));
        }
    }, [products, category]);

    return (
        <section className="mt-16">
            {/* Section Heading */}
            <div className="mb-10 flex flex-col items-start text-left">

                <span className="mb-3 rounded-full bg-[#e5f6f7] px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#49aeb8]">
                    Related Product
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-[#202b35] sm:text-4xl">
                    Explore Our{" "}
                    <span className="text-[#49b8c1]">Product</span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                    Discover the latest trends, helpful tips, product
                    updates and inspiring stories from GMK
                </p>

                <div className="mt-5 h-1 w-96 rounded-full bg-gradient-to-r from-[#04474c] to-[#49c0c9]" />

            </div>


            {/* Products Container */}
            <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {relatedProducts.map((product) => (
                    <div key={product._id}>
                        <Item product={product} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RelatedProducts;
