import { useMemo, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Everyday Backpack",
    category: "Accessories",
    description: "A lightweight bag for commutes and weekend trips.",
    price: 64,
    emoji: "🎒",
    color: "#f5bbbb",
  },
  {
    id: 2,
    name: "Ceramic Pour-Over",
    category: "Kitchen",
    description: "A simple brewer for a slower morning coffee.",
    price: 32,
    emoji: "☕",
    color: "#ffe9d8",
  },
  {
    id: 3,
    name: "Desk Lamp",
    category: "Workspace",
    description: "Warm, adjustable lighting for focused evenings.",
    price: 48,
    emoji: "💡",
    color: "#fff2bd",
  },
  {
    id: 4,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Comfortable over-ear headphones for daily listening.",
    price: 89,
    emoji: "🎧",
    color: "#dff3ef",
  },
  {
    id: 5,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Comfortable over-ear headphones for daily listening.",
    price: 82,
    emoji: "🎧",
    color: "#769a7e",
  },
  {
    id: 4,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Comfortable over-ear headphones for daily listening.",
    price: 89,
    emoji: "🎧",
    color: "#dff3ef",
  },
];

export default function App() {
  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filteredProducts = products.filter((product) =>
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(query),
    );

    if (sortOrder === "low-to-high") {
      return [...filteredProducts].sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high-to-low") {
      return [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    return filteredProducts;
  }, [search, sortOrder]);

  function addToCart(productId) {
    setCart((currentCart) => ({
      ...currentCart,
      [productId]: (currentCart[productId] || 0) + 1,
    }));
  }

  function toggleFavorite(productId) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(productId)
        ? currentFavorites.filter((id) => id !== productId)
        : [...currentFavorites, productId],
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>Featured products</h1>

        <div className="counters" aria-live="polite">
          <div className="counter">🛒 Cart: {cartCount}</div>
          <div className="counter">♥ Favourites: {favorites.length}</div>
        </div>
      </header>

      <div className="toolbar">
        <label className="search-label">
          <span className="visually-hidden">Search products</span>
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="sort-label">
          <span>Sort by</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Featured</option>
            <option value="low-to-high">Price: low to high</option>
            <option value="high-to-low">Price: high to low</option>
          </select>
        </label>
      </div>

      {visibleProducts.length > 0 ? (
        <section className="product-grid" aria-label="Products">
          {visibleProducts.map((product) => {
            const isFavorite = favorites.includes(product.id);

            return (
              <article className="card" key={product.id}>
                <div
                  className="product-image"
                  style={{ "--product-color": product.color }}
                  aria-hidden="true"
                >
                  <span className="product-emoji">{product.emoji}</span>
                </div>

                <div className="card-content">
                  <div className="category">{product.category}</div>
                  <h2>{product.name}</h2>
                  <p className="description">{product.description}</p>

                  <div className="card-footer">
                    <span className="price">${product.price.toFixed(2)}</span>

                    <div className="actions">
                      <button
                        className={`favorite ${isFavorite ? "active" : ""}`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={
                          isFavorite
                            ? "Remove from favourites"
                            : "Add to favourites"
                        }
                        aria-pressed={isFavorite}
                      >
                        {isFavorite ? "♥" : "♡"}
                      </button>

                      <button
                        className="add-to-cart"
                        onClick={() => addToCart(product.id)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <p className="empty-state">No products match your search.</p>
      )}
    </main>
  );
}
