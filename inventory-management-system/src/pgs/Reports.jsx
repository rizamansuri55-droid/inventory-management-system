function Reports() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Reports</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Products</h3>
          <h2>15</h2>
        </div>

        <div className="card">
          <h3>Warehouses</h3>
          <h2>5</h2>
        </div>

        <div className="card">
          <h3>Suppliers</h3>
          <h2>15</h2>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <h2>₹8,75,000</h2>
        </div>
      </div>

      <h2 style={{ marginTop: "25px" }}>
        Inventory Report
      </h2>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Dell Latitude Laptop</td>
            <td>40</td>
            <td>In Stock</td>
          </tr>

          <tr>
            <td>HP LaserJet Printer</td>
            <td>8</td>
            <td>Low Stock</td>
          </tr>

          <tr>
            <td>Office Chair</td>
            <td>65</td>
            <td>In Stock</td>
          </tr>

          <tr>
            <td>Router</td>
            <td>20</td>
            <td>In Stock</td>
          </tr>

          <tr>
            <td>Mechanical Keyboard</td>
            <td>12</td>
            <td>Low Stock</td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ marginTop: "30px", marginBottom: "15px" }}>
        Business Report Summary
      </h2>

      <div className="report-summary-grid">
        <div className="report-card">
          <h3>15</h3>
          <p>Products</p>
        </div>

        <div className="report-card">
          <h3>5</h3>
          <p>Warehouses</p>
        </div>

        <div className="report-card">
          <h3>15</h3>
          <p>Suppliers</p>
        </div>

        <div className="report-card">
          <h3>25</h3>
          <p>Orders</p>
        </div>

        <div className="report-card">
          <h3>₹8.75L</h3>
          <p>Revenue</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;