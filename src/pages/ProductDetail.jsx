import React, { useState } from "react";
import "./product-detail.css";

const product = {
  name: "Premium Running Sneakers",
  category: "Men's Shoes",
  price: 89.99,
  oldPrice: 120.0,
  rating: 4.8,
  reviews: 128,
  description:
    "Experience ultimate comfort with our premium running sneakers. Designed with lightweight materials, breathable fabric, and advanced cushioning for everyday performance.",
  images: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  ],
};

export default function ProductDetail() {
  const [image, setImage] = useState(0);
  const [color, setColor] = useState("Red");
  const [size, setSize] = useState("42");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-detail">
      {/* Product Images */}
      <div className="product-gallery">
        <div className="product-thumbnails">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Product"
              className={image === index ? "selected" : ""}
              onClick={() => setImage(index)}
            />
          ))}
        </div>

        <div className="product-main-image">
          <img src={product.images[image]} alt={product.name} />
        </div>
      </div>

      {/* Product Information */}
      <div className="product-content">
        <span className="product-category">{product.category}</span>

        <h1>{product.name}</h1>

        <div className="product-rating">
          ⭐ {product.rating}
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="product-price">
          <strong>${product.price.toFixed(2)}</strong>
          <del>${product.oldPrice.toFixed(2)}</del>
          <span className="sale-label">25% OFF</span>
        </div>

        <p className="product-description">{product.description}</p>

        {/* Colors */}
        <div className="product-option">
          <h3>Color: {color}</h3>

          <div className="product-colors">
            {[
              { name: "Red", value: "#e63946" },
              { name: "Black", value: "#222" },
              { name: "White", value: "#eee" },
            ].map((item) => (
              <button
                key={item.name}
                className={color === item.name ? "active" : ""}
                style={{ background: item.value }}
                onClick={() => setColor(item.name)}
                aria-label={item.name}
              />
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="product-option">
          <h3>Size: {size}</h3>

          <div className="product-sizes">
            {["39", "40", "41", "42", "43", "44"].map((item) => (
              <button
                key={item}
                className={size === item ? "active" : ""}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="product-option">
          <h3>Quantity</h3>

          <div className="product-quantity">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              -
            </button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>

        {/* Actions */}
        <div className="product-actions">
          <button
            className="add-to-cart"
            onClick={() => alert(`Added ${quantity} item(s) to cart`)}
          >
            Add to Cart
          </button>

          <button className="buy-now">Buy Now</button>
        </div>

        {/* Extra Information */}
        <div className="product-benefits">
          <p>🚚 Free Shipping</p>
          <p>↩️ 30 Days Return</p>
          <p>🔒 Secure Payment</p>
        </div>
      </div>
    </div>
  );
}
