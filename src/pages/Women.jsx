import React, { useMemo, useState } from "react";
import { Outlet } from "react-router-dom";

const brandOptions = [
  { label: "HRX", count: 483 },
  { label: "Roadster", count: 236 },
];

const categoryOptions = [
  { label: "Tshirts", count: 5122 },
  { label: "Shirts", count: 3258 },
  { label: "Trousers", count: 1913 },
];

const discountOptions = [
  { label: "10% and above", count: 278 },
  { label: "20% and above", count: 489 },
];

const priceOptions = [
  { label: "Rs. 300 - Rs. 600", value: "300-600" },
  { label: "Rs. 600 - Rs. 900", value: "600-900" },
];

function Women() {
  const [selectedBrands, setSelectedBrands] = useState(new Set());
  const [selectedCategories, setSelectedCategories] = useState(new Set());
  const [selectedDiscounts, setSelectedDiscounts] = useState(new Set());
  const [selectedPrice, setSelectedPrice] = useState("");

  const toggleInSet = (set, value) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  const outletContext = useMemo(() => ({
      selectedBrands: [...selectedBrands],
      selectedCategories: [...selectedCategories],
      selectedDiscounts: [...selectedDiscounts],
      selectedPrice,
    }),
    [selectedBrands,selectedCategories,selectedDiscounts,selectedPrice,]
  );

  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar */}
        <div className="col-12 col-md-3 col-lg-2">

          <nav
            className="sticky-top bg-white border-end"
            style={{
              top: "70px", // Header height
              height: "calc(100vh - 70px)",
              overflowY: "auto",
            }}
          >
            <div className="list-group list-group-flush mt-3">

              <div className="list-group-item">
                <h4 className="fw-bold">Filters</h4>
              </div>

              {/* Brand */}
              <div className="list-group-item">
                <h5>Brand</h5>

                {brandOptions.map((b) => (
                  <label
                    key={b.label}
                    className="d-flex align-items-center gap-2 mb-2"
                  >
                    <input
                      type="checkbox"
                      className="form-check-input m-0"
                      checked={selectedBrands.has(b.label)}
                      onChange={() =>
                        setSelectedBrands((s) => toggleInSet(s, b.label))
                      }
                    />

                    <span>
                      {b.label}
                      <small className="text-secondary">
                        {" "}
                        ({b.count})
                      </small>
                    </span>
                  </label>
                ))}
              </div>

              {/* Category */}
              <div className="list-group-item">
                <h5>Category</h5>

                {categoryOptions.map((c) => (
                  <label
                    key={c.label}
                    className="d-flex align-items-center gap-2 mb-2"
                  >
                    <input
                      type="checkbox"
                      className="form-check-input m-0"
                      checked={selectedCategories.has(c.label)}
                      onChange={() =>
                        setSelectedCategories((s) => toggleInSet(s, c.label))
                      }
                    />

                    <span>
                      {c.label}
                      <small className="text-secondary">
                        {" "}
                        ({c.count})
                      </small>
                    </span>
                  </label>
                ))}
              </div>

              {/* Price */}
              <div className="list-group-item">
                <h5>Price</h5>

                {priceOptions.map((p) => (
                  <label
                    key={p.value}
                    className="d-flex align-items-center gap-2 mb-2"
                  >
                    <input
                      type="radio"
                      name="price"
                      className="form-check-input m-0"
                      checked={selectedPrice === p.value}
                      onChange={() => setSelectedPrice(p.value)}
                    />

                    <span>{p.label}</span>
                  </label>
                ))}
              </div>

              {/* Discount */}
              <div className="list-group-item">
                <h5>Discount</h5>

                {discountOptions.map((d) => (
                  <label
                    key={d.label}
                    className="d-flex align-items-center gap-2 mb-2"
                  >
                    <input
                      type="checkbox"
                      className="form-check-input m-0"
                      checked={selectedDiscounts.has(d.label)}
                      onChange={() =>
                        setSelectedDiscounts((s) => toggleInSet(s, d.label))
                      }
                    />

                    <span>
                      {d.label}
                      <small className="text-secondary">
                        {" "}
                        ({d.count})
                      </small>
                    </span>
                  </label>
                ))}
              </div>

            </div>
          </nav>

        </div>

        {/* Products */}
        <div className="col-12 col-md-9 col-lg-10">
          <Outlet context={outletContext} />
        </div>

      </div>
    </div>
  );
}

export default Women;