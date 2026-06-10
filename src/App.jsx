import { useState } from "react";
import { useSelector } from "react-redux";
import { Leaf, ShoppingCart } from "lucide-react";
import AboutUs from "./components/AboutUs.jsx";
import CartItem from "./components/CartItem.jsx";
import ProductList from "./components/ProductList.jsx";
import { selectCartTotalQuantity } from "./features/cart/CartSlice.jsx";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("landing");
  const cartQuantity = useSelector(selectCartTotalQuantity);
  const showHeader = activePage !== "landing";

  return (
    <div className="app-shell">
      {showHeader && (
        <header className="site-header">
          <button className="brand-button" type="button" onClick={() => setActivePage("landing")}>
            <Leaf size={22} aria-hidden="true" />
            Paradise Nursery
          </button>
          <nav aria-label="Main navigation">
            <button
              className={activePage === "products" ? "nav-button active" : "nav-button"}
              type="button"
              onClick={() => setActivePage("products")}
            >
              Plants
            </button>
            <button
              className={activePage === "cart" ? "cart-nav active" : "cart-nav"}
              type="button"
              onClick={() => setActivePage("cart")}
              aria-label={`Shopping cart with ${cartQuantity} ${cartQuantity === 1 ? "item" : "items"}`}
            >
              <ShoppingCart size={20} aria-hidden="true" />
              <span>Cart</span>
              <strong>{cartQuantity}</strong>
            </button>
          </nav>
        </header>
      )}

      {activePage === "landing" && (
        <main className="landing-page">
          <section className="landing-content">
            <div className="brand-mark" aria-hidden="true">
              <Leaf size={34} />
            </div>
            <p className="eyebrow">Indoor plants delivered with care</p>
            <h1>Paradise Nursery</h1>
            <AboutUs />
            <button className="primary-action" type="button" onClick={() => setActivePage("products")}>
              Get Started
            </button>
          </section>
        </main>
      )}

      {activePage === "products" && <ProductList onViewCart={() => setActivePage("cart")} />}

      {activePage === "cart" && <CartItem onContinueShopping={() => setActivePage("products")} />}
    </div>
  );
}
