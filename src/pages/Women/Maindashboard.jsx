import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate, useOutletContext } from "react-router-dom";

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function WomenCard({ product, onToggleWishlist, isWishlisted, onBuy }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100 shadow-sm">

        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ height: "300px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">

          <h5 className="card-title">{product.name}</h5>

          <p className="text-muted">
            {product.brand} • {product.category}
          </p>

          <div className="d-flex align-items-center gap-2">
            <h6 className="mb-0">₹{product.price}</h6>
            <span className="text-success">
              {product.discountLabel}
            </span>
          </div>

          <div className="mt-auto d-flex gap-2 pt-3">

            <button
              className={`btn ${
                isWishlisted
                  ? "btn-outline-danger"
                  : "btn-outline-primary"
              } flex-fill`}
              onClick={() => onToggleWishlist(product)}
            >
              {isWishlisted
                ? "Remove Wishlist"
                : "Add Wishlist"}
            </button>

            <button
              className="btn btn-primary flex-fill"
              onClick={() => onBuy(product)}
            >
              Buy
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

function Maindashboard() {
  const navigate = useNavigate();

  const outletContext = useOutletContext() || {};

  const {
    selectedBrands = [],
    selectedCategories = [],
    selectedDiscounts = [],
    selectedPrice = "",
  } = outletContext;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [wishlist, setWishlist] = useState(() =>
    readLS("wishlistWomen", [])
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://6a3210337bc5e1c6126686d8.mockapi.io/products"
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const wishSet = useMemo(() => new Set(wishlist), [wishlist]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (
        selectedBrands.length &&
        !selectedBrands.includes(p.brand)
      )
        return false;

      if (
        selectedCategories.length &&
        !selectedCategories.includes(p.category)
      )
        return false;

      if (
        selectedDiscounts.length &&
        !selectedDiscounts.includes(p.discountLabel)
      )
        return false;

      if (selectedPrice) {
        const [min, max] = selectedPrice
          .split("-")
          .map(Number);

        if (p.price < min || p.price > max) {
          return false;
        }
      }

      return true;
    });
  }, [
    products,
    selectedBrands,
    selectedCategories,
    selectedDiscounts,
    selectedPrice,
  ]);

  const toggleWishlist = (product) => {
    const next = new Set(wishlist);

    if (next.has(product.id)) {
      next.delete(product.id);
    } else {
      next.add(product.id);
    }

    const arr = Array.from(next);

    setWishlist(arr);

    writeLS("wishlistWomen", arr);
  };

  const buyNow = (product) => {
    writeLS("selectedPaymentItem", product);

    const bag = readLS("bagWomen", []);

    if (!bag.find((item) => item.id === product.id)) {
      writeLS("bagWomen", [...bag, product]);
    }

    navigate("/payment");
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h3>Loading Products...</h3>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-3">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Women Products</h4>

        <h6>
          Showing {filteredProducts.length} Products
        </h6>
      </div>

      <div className="row g-4">

        {filteredProducts.map((product) => (
          <WomenCard
            key={product.id}
            product={product}
            isWishlisted={wishSet.has(product.id)}
            onToggleWishlist={toggleWishlist}
            onBuy={buyNow}
          />
        ))}

      </div>

    </div>
  );
}

export default Maindashboard;
