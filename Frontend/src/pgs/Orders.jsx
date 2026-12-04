function Orders() {
  const orders = [
    ["ORD001", "Reliance Retail", "Dell Laptop", "Delivered"],
    ["ORD002", "Croma", "Projector", "Shipped"],
    ["ORD003", "Vijay Sales", "Printer", "Processing"],
    ["ORD004", "Amazon India", "Keyboard", "Delivered"],
    ["ORD005", "Flipkart", "Mouse", "Pending"],
    ["ORD006", "JioMart", "Monitor", "Shipped"],
    ["ORD007", "Tata Cliq", "SSD", "Delivered"],
    ["ORD008", "Digital World", "Router", "Processing"],
    ["ORD009", "Tech Solutions", "Webcam", "Delivered"],
    ["ORD010", "ABC Technologies", "Laptop Stand", "Pending"],
    ["ORD011", "XYZ Enterprises", "HP Printer", "Shipped"],
    ["ORD012", "Smart Electronics", "Dell Monitor", "Delivered"],
    ["ORD013", "Future Systems", "Logitech Mouse", "Processing"],
    ["ORD014", "Modern Traders", "Mechanical Keyboard", "Delivered"],
    ["ORD015", "Prime Tech", "Wi-Fi Router", "Pending"],
    ["ORD016", "National Corp", "Tablet", "Shipped"],
    ["ORD017", "Eastern Retail", "Scanner", "Delivered"],
    ["ORD018", "Southern Electronics", "Projector", "Processing"],
    ["ORD019", "Elite Business", "Printer", "Delivered"],
    ["ORD020", "Star Industries", "Monitor", "Shipped"],
    ["ORD021", "Global Solutions", "Headphones", "Pending"],
    ["ORD022", "TechZone India", "SSD Drive", "Delivered"],
    ["ORD023", "Innovative Systems", "Webcam", "Shipped"],
    ["ORD024", "Bharat Technologies", "Laptop", "Processing"],
    ["ORD025", "City Electronics", "Router", "Delivered"],
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status delivered";
      case "Shipped":
        return "status shipped";
      case "Processing":
        return "status processing";
      case "Pending":
        return "status pending";
      default:
        return "status";
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Orders</h1>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order[0]}</td>
              <td>{order[1]}</td>
              <td>{order[2]}</td>
              <td>
                <span className={getStatusClass(order[3])}>
                  {order[3]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;