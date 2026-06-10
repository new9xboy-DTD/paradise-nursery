import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Check, ShoppingCart } from "lucide-react";
import { addItem, selectCartProductIds } from "../features/cart/CartSlice.jsx";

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
    ],
  },
  {
    category: "Succulents",
    products: [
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
    ],
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function ProductList({ onViewCart }) {
  const dispatch = useDispatch();
  const cartProductIds = useSelector(selectCartProductIds);
  const totalProducts = useMemo(
    () => productGroups.reduce((total, group) => total + group.products.length, 0),
    []
  );

  const handleAddToCart = (product, category) => {
    dispatch(addItem({ ...product, category }));
  };

  return (
    <main className="catalog-page">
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
  );
}
