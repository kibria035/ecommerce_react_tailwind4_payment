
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

                {/* Section Heading */}
                <div className="mb-8">
                    <h2 className="text-[25px] font-semibold tracking-tight text-[#41474b] sm:text-[27px]">
                        New <span className="font-normal text-[#70c2ca]">
                            Arrivals
                        </span>
                    </h2>

                    <p className="mt-3 max-w-[360px] text-[13px] leading-[18px] text-[#858585]">
                        Discover the best deals on top-quality products,
                        Crafted to elevate your everyday experience.
                    </p>
                </div>

                {/* New Arrivals Slider */}
                <ProductSlider products={newArrivals} />

            </div>
        </section>
    );
};

export default NewArrivals;
