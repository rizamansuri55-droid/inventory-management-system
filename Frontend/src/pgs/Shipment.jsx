function Shipment() {
  const shipments = [
    ["SH001", "Mumbai Warehouse", "Ahmedabad Warehouse", "Delivered"],
    ["SH002", "Delhi Warehouse", "Mumbai Warehouse", "In Transit"],
    ["SH003", "Bengaluru Warehouse", "Hyderabad Warehouse", "Processing"],
    ["SH004", "Ahmedabad Warehouse", "Delhi Warehouse", "Delivered"],
    ["SH005", "Mumbai Warehouse", "Bengaluru Warehouse", "Delivered"],
    ["SH006", "Delhi Warehouse", "Hyderabad Warehouse", "In Transit"],
    ["SH007", "Hyderabad Warehouse", "Mumbai Warehouse", "Processing"],
    ["SH008", "Bengaluru Warehouse", "Delhi Warehouse", "Delivered"],
    ["SH009", "Ahmedabad Warehouse", "Hyderabad Warehouse", "In Transit"],
    ["SH010", "Mumbai Warehouse", "Delhi Warehouse", "Delivered"],
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status delivered";
      case "In Transit":
        return "status transit";
      case "Processing":
        return "status processing";
      default:
        return "status";
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shipment Tracking</h1>

      <table>
        <thead>
          <tr>
            <th>Shipment ID</th>
            <th>From Warehouse</th>
            <th>To Warehouse</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {shipments.map((shipment, index) => (
            <tr key={index}>
              <td>{shipment[0]}</td>
              <td>{shipment[1]}</td>
              <td>{shipment[2]}</td>
              <td>
                <span className={getStatusClass(shipment[3])}>
                  {shipment[3]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Shipment;