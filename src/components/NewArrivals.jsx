
import React from "react";
import { products } from "../assets/data";
import ProductSlider from "./ProductSlider";

const NewArrivals = () => {

    // Get five products from the data
    const newArrivals = products.slice(2, 7);

    return (
        <section
            id="collection"
            className="w-full bg-[#f0f9fb] px-5 py-10 sm:px-8 md:py-12 lg:px-10"
        >
            <div className="mx-auto max-w-[1440px]">


                <div className="mb-10 flex flex-col items-start text-left">

                    <span className="mb-3 rounded-full bg-[#e5f6f7] px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#49aeb8]">
                        New Arrivals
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

                {/* Section Heading */}


                {/* New Arrivals Slider */}
                <ProductSlider products={newArrivals} />

            </div>
        </section>
    );
};

export default NewArrivals;
