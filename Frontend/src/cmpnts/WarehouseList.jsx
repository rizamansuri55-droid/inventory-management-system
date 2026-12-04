function WarehouseList() {
  const warehouses = [
    {
      id: "W001",
      name: "Ahmedabad Warehouse",
      location: "Ahmedabad, Gujarat",
      capacity: 500,
      currentStock: 350,
      manager: "Rahul Sharma",
      status: "Active",
    },
    {
      id: "W002",
      name: "Vadodara Warehouse",
      location: "Vadodara, Gujarat",
      capacity: 400,
      currentStock: 280,
      manager: "Priya Patel",
      status: "Active",
    },
    {
      id: "W003",
      name: "Surat Warehouse",
      location: "Surat, Gujarat",
      capacity: 450,
      currentStock: 320,
      manager: "Amit Shah",
      status: "Active",
    },
    {
      id: "W004",
      name: "Rajkot Warehouse",
      location: "Rajkot, Gujarat",
      capacity: 350,
      currentStock: 220,
      manager: "Neha Joshi",
      status: "Active",
    },
    {
      id: "W005",
      name: "Gandhinagar Warehouse",
      location: "Gandhinagar, Gujarat",
      capacity: 300,
      currentStock: 150,
      manager: "Vikas Mehta",
      status: "Limited Space",
    },
  ];

  return (
    <div className="table-container">
      <h2 className="title">Warehouse Management</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>Warehouse ID</th>
            <th>Warehouse Name</th>
            <th>Location</th>
            <th>Capacity</th>
            <th>Current Stock</th>
            <th>Manager</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {warehouses.map((warehouse) => (
            <tr key={warehouse.id}>
              <td>{warehouse.id}</td>
              <td>{warehouse.name}</td>
              <td>{warehouse.location}</td>
              <td>{warehouse.capacity}</td>
              <td>{warehouse.currentStock}</td>
              <td>{warehouse.manager}</td>
              <td
                style={{
                  color:
                    warehouse.status === "Limited Space"
                      ? "#DC2626"
                      : "#16A34A",
                  fontWeight: "bold",
                }}
              >
                {warehouse.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default WarehouseList;