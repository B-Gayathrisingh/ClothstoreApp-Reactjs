import React from 'react'
import "./clothstore.css"

const Clothstore = () => {
    const products = [
    {
      productId: 101,
      productName: "T-Shirt",
      description: "Cotton material",
      price: 499,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      productId: 102,
      productName: "Jeans",
      description: "Slim fit denim",
      price: 1299,
      sizes: ["M", "L", "XL"],
    },
    {
      productId: 103,
      productName: "Jacket",
      description: "Winter collection",
      price: 2499,
      sizes: ["L", "XL"],
    },
  ];

  return (
    <div className='Clothstore'>
        <h1>Cloth Store Listing</h1>
        {products.length === 0 ? (
        <p className="no-products">No Products Available</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>Description</th>
              <th>Price (₹)</th>
              <th>Available Sizes</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.productId}>
                <td>{p.productId}</td>
                <td>{p.productName}</td>
                <td>{p.description}</td>
                <td className="price">₹{p.price}</td>
                <td>{p.sizes.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  )
}

export default Clothstore