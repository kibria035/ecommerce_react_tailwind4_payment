
import { Heart } from "lucide-react";

export default function ProductCard({ product, flash = false }) {
    return (
        <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <button
                    aria-label="Add to wishlist"
                    className="absolute right-2 top-2 rounded-full bg-white p-2 text-gray-500 shadow-sm hover:text-red-500"
                >
                    <Heart size={17} />
                </button>

                <span className={`absolute bottom-0 left-0 rounded-tr-lg px-3 py-1 text-xs font-bold text-white ${flash ? "bg-rose-500" : "bg-yellow-400 text-gray-900"
                    }`}>
                    -{product.discount}%
                </span>
            </div>

            <div className="p-3">
                <h3 className="line-clamp-2 min-h-10 text-sm font-medium text-gray-800">
                    {product.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className={`text-lg font-extrabold ${flash ? "text-rose-600" : "text-gray-900"
                        }`}>
                        ৳{product.price}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                        ৳{product.oldPrice}
                    </span>
                </div>
            </div>
        </article>
    );
}
