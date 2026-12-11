
const WISHLIST_KEY = "gmk_daily_wishlist";

export const getWishlist = () => {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
        return [];
    }
};

export const saveWishlist = (items) => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("wishlistUpdated"));
};

export const addWishlist = (product) => {
    const items = getWishlist();

    const exists = items.some(
        (item) => String(item._id || item.id) === String(product._id || product.id)
    );

    if (!exists) {
        saveWishlist([...items, product]);
    }

    return !exists;
};

export const removeWishlist = (id) => {
    const items = getWishlist().filter(
        (item) => String(item._id || item.id) !== String(id)
    );

    saveWishlist(items);
};

export const isWishlisted = (id) => {
    return getWishlist().some(
        (item) => String(item._id || item.id) === String(id)
    );
};
