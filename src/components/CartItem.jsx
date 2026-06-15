import { useDispatch, useSelector } from "react-redux";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  removeItem,
  selectCartItems,
  selectCartTotalQuantity,
  updateQuantity,
} from "../features/cart/CartSlice.jsx";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectCartTotalQuantity);

  const calculateTotalAmount = () =>
    items.reduce((total, item) => total + item.quantity * item.price, 0);

  const totalCost = calculateTotalAmount();

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  const handleRemove = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const handleCheckout = () => {
    window.alert("Checkout is coming soon.");
  };

  return (
    <main className="cart-page">
      <section className="cart-heading">
        <div>
          <p className="eyebrow">Shopping cart</p>
          <h1>Your selected plants</h1>
          <p>
            {totalQuantity === 0
              ? "Your cart is empty."
              : `${totalQuantity} plant${totalQuantity === 1 ? "" : "s"} ready for your home.`}
          </p>
        </div>
        <div className="cart-total-box" aria-live="polite">
          <span>Total</span>
          <strong>{formatCurrency(totalCost)}</strong>
        </div>
      </section>

      {items.length === 0 ? (
        <section className="empty-cart">
          <ShoppingBag size={40} aria-hidden="true" />
          <h2>No plants in the cart yet</h2>
          <p>Browse the catalog and add a few favorites to get started.</p>
          <button className="primary-action" type="button" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </section>
      ) : (
        <>
          <section className="cart-list" aria-label="Cart items">
            {items.map((item) => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-main">
                  <span>{item.category}</span>
                  <h2>{item.name}</h2>
                  <p>{formatCurrency(item.price)} each</p>
                </div>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button
                    type="button"
                    onClick={() => handleDecrease(item)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <strong>{item.quantity}</strong>
                  <button
                    type="button"
                    onClick={() => handleIncrease(item)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>
                <strong className="line-total">{formatCurrency(item.price * item.quantity)}</strong>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 size={18} aria-hidden="true" />
                </button>
              </article>
            ))}
          </section>

          <section className="cart-actions" aria-label="Cart actions">
            <button className="secondary-action" type="button" onClick={onContinueShopping}>
              Continue Shopping
            </button>
            <button className="primary-action" type="button" onClick={handleCheckout}>
              Checkout
            </button>
          </section>
        </>
      )}
    </main>
  );
}
