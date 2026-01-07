import React, { useState } from "react";
import searchIcon from "./search-alt-1.svg";

const ProductSearch = () => {
  const products = [
    {
      id: 1,
      name: "High-End Laptop",
      price: 3200,
      category: "Electronics",
      inStock: true,
      rating: 4.8,
      description: "Powerful workstation for developers and creators.",
    },
    {
      id: 2,
      name: "Ergonomic Mouse",
      price: 85,
      category: "Accessories",
      inStock: true,
      rating: 4.5,
      description: "Wireless vertical mouse designed to reduce wrist strain.",
    },
    {
      id: 3,
      name: "Mechanical Keyboard",
      price: 150,
      category: "Accessories",
      inStock: false,
      rating: 4.9,
      description: "RGB backlit keyboard with tactile blue switches.",
    },
    {
      id: 4,
      name: "Ultra-Wide Monitor",
      price: 600,
      category: "Electronics",
      inStock: true,
      rating: 4.7,
      description: "34-inch curved display for immersive multitasking.",
    },
    {
      id: 5,
      name: "Noise-Cancelling Headphones",
      price: 250,
      category: "Audio",
      inStock: true,
      rating: 4.6,
      description: "Over-ear headphones with active noise cancellation.",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleSearch = () => {
    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(results);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search product..."
        />
        <button onClick={handleSearch}>
          <img src={searchIcon} alt="search" style={{ width: "15px" }} />
        </button>
      </div>

      <ul>
        {filteredProducts.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductSearch;
