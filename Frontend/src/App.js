import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./cmpnts/Sidebar";
import Navbar from "./cmpnts/Navbar";

import Dashboard from "./pgs/Dashboard";
import Analytics from "./pgs/Analytics";
import Reports from "./pgs/Reports";
import Products from "./pgs/Products";
import Warehouse from "./cmpnts/Warehouse";

import Suppliers from "./pgs/Suppliers";
import Shipments from "./pgs/Shipment";
import Sales from "./pgs/Sales";
import Orders from "./pgs/Orders";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Sidebar />

        <div className="main">
          <Navbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/products" element={<Products />} />
            <Route path="/warehouses" element={<Warehouse />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            

            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/shipments" element={<Shipments />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;