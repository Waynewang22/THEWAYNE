"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { catalog, pesos, productPhoto } from "./catalog";

const storageKey = "wayne-cart-v1";

function ProductCard({ item, onAdd }) {
  return (
    <article className="card product-card" id={item.id}>
      <div className={`product-photo product-photo--${item.id}`}>
        <Image src={productPhoto} alt={item.photoAlt} fill sizes="(max-width: 560px) 94vw, (max-width: 800px) 45vw, 30vw" />
      </div>
      <div className="product-copy">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p className="product-price">{pesos.format(item.price)}</p>
        <button className="button add-button" type="button" onClick={() => onAdd(item)} aria-label={`Add ${item.name} to cart`}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default function Shop() {
  const [quantities, setQuantities] = useState(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    let saved = {};
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey));
      saved = Object.fromEntries(catalog.flatMap(({ id }) => {
        const quantity = stored?.[id];
        return Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99 ? [[id, quantity]] : [];
      }));
    } catch {
      // The cart can still be used if local storage is unavailable.
    }
    setQuantities(saved);
  }, []);

  useEffect(() => {
    if (quantities === null) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(quantities));
    } catch {
      // Keep the current cart in memory.
    }
  }, [quantities]);

  const lines = catalog.filter(item => quantities?.[item.id] > 0);
  const count = lines.reduce((sum, item) => sum + quantities[item.id], 0);
  const total = lines.reduce((sum, item) => sum + quantities[item.id] * item.price, 0);

  function changeQuantity(item, change) {
    const current = quantities?.[item.id] ?? 0;
    const quantity = change === null ? 0 : Math.max(0, Math.min(99, current + change));
    setQuantities(previous => ({ ...previous, [item.id]: quantity }));
    setAnnouncement(quantity > 0
      ? `${item.name} quantity: ${quantity}${quantity === 99 ? " (maximum)" : ""}.`
      : `${item.name} removed from cart.`);
  }

  return (
    <>
      <nav className="shop-nav" aria-label="Shop navigation">
        <a href="#products">Products</a>
        <a className="button" href="#cart">Cart ({count})</a>
      </nav>
      <p className="visually-hidden" role="status">{announcement}</p>
      <div className="shop-grid">
        <section id="products" aria-labelledby="products-heading">
          <h2 id="products-heading">Shop the look</h2>
          <p className="caption">Sample prices in Philippine pesos.</p>
          <div className="product-grid">
            {catalog.map(item => <ProductCard key={item.id} item={item} onAdd={() => changeQuantity(item, 1)} />)}
          </div>
        </section>
        <aside className="card cart" id="cart" aria-labelledby="cart-heading" tabIndex={-1}>
          <h2 id="cart-heading">Your cart</h2>
          {lines.length === 0 ? <p>Your cart is empty.</p> : (
            <ul className="cart-lines">
              {lines.map(item => {
                const quantity = quantities[item.id];
                return (
                  <li key={item.id} className="cart-line">
                    <div className="cart-line-top">
                      <strong>{item.name}</strong>
                      <strong>{pesos.format(item.price * quantity)}</strong>
                    </div>
                    <div className="cart-line-controls">
                      <div className="quantity" role="group" aria-label={`${item.name} quantity`}>
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={quantity === 1} onClick={() => changeQuantity(item, -1)}>−</button>
                        <span>{quantity}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} disabled={quantity === 99} onClick={() => changeQuantity(item, 1)}>+</button>
                      </div>
                      <button className="remove-item" type="button" aria-label={`Remove ${item.name}`} onClick={() => changeQuantity(item, null)}>Remove</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="cart-total"><strong>Subtotal</strong><strong>{pesos.format(total)}</strong></div>
          <p className="caption">Demo cart. No orders or payments are processed.</p>
        </aside>
      </div>
    </>
  );
}
