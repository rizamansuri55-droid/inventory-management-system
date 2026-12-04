import { Link } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaWarehouse,
  FaUsers,
  FaShoppingCart,
  FaMoneyBillWave,
  FaTruck,
  FaChartBar,
  FaFileAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Inventory Management System</h2>

      <ul>
        <li>
          <Link to="/">
            <FaHome /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/products">
            <FaBox /> Products
          </Link>
        </li>

        <li>
          <Link to="/warehouses">
            <FaWarehouse /> Warehouses
          </Link>
        </li>

        <li>
          <Link to="/suppliers">
            <FaUsers /> Suppliers
          </Link>
        </li>

        <li>
          <Link to="/orders">
            <FaShoppingCart /> Orders
          </Link>
        </li>

        <li>
          <Link to="/sales">
            <FaMoneyBillWave /> Sales
          </Link>
        </li>

        <li>
          <Link to="/shipments">
            <FaTruck /> Shipments
          </Link>
        </li>

        <li>
          <Link to="/analytics">
            <FaChartBar /> Analytics
          </Link>
        </li>

        <li>
          <Link to="/reports">
            <FaFileAlt /> Reports
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;