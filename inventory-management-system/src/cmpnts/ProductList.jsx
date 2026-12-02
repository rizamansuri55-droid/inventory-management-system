
import { useLocation } from "react-router-dom";
import products from "../Data/products.jsx";

function ProductList() {
  const location = useLocation();

  const search = location.state?.search || "";

  const filteredProducts = products.filter((product) => {
    const term = search.toLowerCase().trim();

    return (
      product.name.toLowerCase().includes(term) ||
      product.id.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  return (
    <div className="table-container">

      <h2 className="title">
        {search ? `Search Results: ${search}` : "Product Inventory"}
      </h2>

      <table className="product-table">

        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price (₹)</th>
            <th>Quantity</th>
            <th>Warehouse</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (
              <tr key={product.id}>

                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>

                <td>
                  {product.price.toLocaleString("en-IN")}
                </td>

                <td>{product.quantity}</td>
                <td>{product.warehouse}</td>

                <td
                  style={{
                    color:
                      product.status === "Low Stock"
                        ? "#DC2626"
                        : "#16A34A",
                    fontWeight: "bold",
                  }}
                >
                  {product.status}
                </td>

              </tr>
            ))

          ) : (

            <tr>
              <td
                colSpan="7"
                style={{
                  textAlign: "center",
                  padding: "25px",
                }}
              >
                No products found.
              </td>
            </tr>

          )}

        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
