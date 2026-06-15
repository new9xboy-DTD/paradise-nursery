import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Check, Leaf, ShoppingCart } from "lucide-react";
import {
  addItem,
  selectCartProductIds,
  selectCartTotalQuantity,
} from "../features/cart/CartSlice.jsx";

const productGroups = [
  {
    category: "Air Purifying Plants",
    products: [
      {
        id: "snake-plant",
        name: "Snake Plant",
        price: 24.99,
        image:
          "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80",
        detail: "A resilient upright plant that handles low light with ease.",
      },
      {
        id: "peace-lily",
        name: "Peace Lily",
        price: 28.5,
        image:
          "https://images.unsplash.com/photo-1616690248035-41a053c79089?auto=format&fit=crop&w=600&q=80",
        detail: "Glossy leaves and elegant white blooms for soft corners.",
      },
      {
        id: "spider-plant",
        name: "Spider Plant",
        price: 17.99,
        image:
          "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80",
        detail: "Arching leaves and baby plantlets for bright, easy greenery.",
      },
      {
        id: "rubber-plant",
        name: "Rubber Plant",
        price: 34.99,
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
        detail: "Bold glossy foliage that makes a room feel fresh and grounded.",
      },
      {
        id: "boston-fern",
        name: "Boston Fern",
        price: 22.5,
        image:
          "https://images.unsplash.com/photo-1463154545680-d59320fd685d?auto=format&fit=crop&w=600&q=80",
        detail: "Feathery fronds that enjoy humidity and soft indirect light.",
      },
      {
        id: "areca-palm",
        name: "Areca Palm",
        price: 39.99,
        image:
          "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
        detail: "A graceful palm that brings height, texture, and filtered color.",
      },
    ],
  },
  {
    category: "Aromatic Plants",
    products: [
      {
        id: "lavender",
        name: "Lavender",
        price: 18.99,
        image:
          "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=600&q=80",
        detail: "A fragrant favorite for bright windows and relaxing rooms.",
      },
      {
        id: "mint",
        name: "Mint",
        price: 12.75,
        image:
          "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80",
        detail: "Fresh leaves for tea, recipes, and sunny kitchen shelves.",
      },
      {
        id: "rosemary",
        name: "Rosemary",
        price: 15.5,
        image:
          "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80",
        detail: "Woody stems and fragrant needles for sunny indoor herb gardens.",
      },
      {
        id: "basil",
        name: "Basil",
        price: 13.99,
        image:
          "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=600&q=80",
        detail: "Tender aromatic leaves for pasta, salads, and fresh sauces.",
      },
      {
        id: "jasmine",
        name: "Jasmine",
        price: 26.99,
        image:
          "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
        detail: "Sweetly scented blooms for bright spaces and gentle evenings.",
      },
      {
        id: "lemon-balm",
        name: "Lemon Balm",
        price: 14.25,
        image:
          "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=600&q=80",
        detail: "Soft citrus fragrance with cheerful leaves for tea and cooking.",
      },
    ],
  },
  {
    category: "Low Maintenance Plants",
    products: [
      {
        id: "zz-plant",
        name: "ZZ Plant",
        price: 32.0,
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
        detail: "Shiny leaves and strong drought tolerance for busy homes.",
      },
      {
        id: "pothos",
        name: "Golden Pothos",
        price: 19.5,
        image:
          "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=600&q=80",
        detail: "Trailing vines that brighten shelves, desks, and plant stands.",
      },
      {
        id: "aloe-vera",
        name: "Aloe Vera",
        price: 16.25,
        image:
          "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80",
        detail: "A sculptural succulent that loves sunshine and dry soil.",
      },
      {
        id: "jade-plant",
        name: "Jade Plant",
        price: 21.0,
        image:
          "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=600&q=80",
        detail: "Compact, glossy, and long-lived with minimal watering needs.",
      },
      {
        id: "monstera",
        name: "Monstera",
        price: 36.5,
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
        detail: "Split leaves and steady growth with a forgiving care routine.",
      },
      {
        id: "philodendron",
        name: "Philodendron",
        price: 23.75,
        image:
          "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=600&q=80",
        detail: "Heart-shaped leaves that trail beautifully from shelves.",
      },
    ],
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function ProductList({ onViewCart, onBackHome }) {
  const dispatch = useDispatch();
  const cartProductIds = useSelector(selectCartProductIds);
  const cartQuantity = useSelector(selectCartTotalQuantity);
  const totalProducts = useMemo(
    () => productGroups.reduce((total, group) => total + group.products.length, 0),
    []
  );

  const handleAddToCart = (product, category) => {
    dispatch(addItem({ ...product, category }));
  };

  return (
    <>
      <header className="site-header product-navbar">
        <button className="brand-button" type="button" onClick={onBackHome}>
          <Leaf size={22} aria-hidden="true" />
          Paradise Nursery
        </button>
        <nav aria-label="Product navigation">
          <button className="nav-button" type="button" onClick={onBackHome}>
            Home
          </button>
          <a className="nav-button active" href="#plants">
            Plants
          </a>
          <button
            className="cart-nav"
            type="button"
            onClick={onViewCart}
            aria-label={`Shopping cart with ${cartQuantity} ${cartQuantity === 1 ? "item" : "items"}`}
          >
            <ShoppingCart size={20} aria-hidden="true" />
            <span>Cart</span>
            <strong>{cartQuantity}</strong>
          </button>
        </nav>
      </header>

      <main className="catalog-page" id="plants">
        <section className="catalog-intro">
          <div>
            <p className="eyebrow">Shop plants</p>
            <h1>Find the right plant for your space</h1>
            <p>
              Choose from {totalProducts} curated indoor plants across practical
              care categories.
            </p>
          </div>
          <button className="secondary-action" type="button" onClick={onViewCart}>
            <ShoppingCart size={18} aria-hidden="true" />
            View Cart
          </button>
        </section>

        {productGroups.map((group) => (
          <section className="product-section" key={group.category}>
            <div className="section-heading">
              <h2>{group.category}</h2>
              <span>{group.products.length} plants</span>
            </div>

            <div className="product-grid">
              {group.products.map((product) => {
                const isAdded = cartProductIds.has(product.id);

                return (
                  <article className="product-card" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <div className="product-card-body">
                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.detail}</p>
                      </div>
                      <div className="product-card-footer">
                        <strong>{formatCurrency(product.price)}</strong>
                        <button
                          className={isAdded ? "added-button" : "add-button"}
                          type="button"
                          onClick={() => handleAddToCart(product, group.category)}
                          disabled={isAdded}
                        >
                          {isAdded ? (
                            <Check size={18} aria-hidden="true" />
                          ) : (
                            <ShoppingCart size={18} aria-hidden="true" />
                          )}
                          {isAdded ? "Added" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
