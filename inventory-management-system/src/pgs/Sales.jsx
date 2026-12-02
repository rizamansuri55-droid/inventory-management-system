function Sales() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Sales Records</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          <tr><td>INV001</td><td>Reliance Digital</td><td>Dell Laptop</td><td>10</td></tr>
          <tr><td>INV002</td><td>Croma</td><td>HP Printer</td><td>5</td></tr>
          <tr><td>INV003</td><td>Vijay Sales</td><td>Router</td><td>8</td></tr>
          <tr><td>INV004</td><td>Amazon</td><td>Keyboard</td><td>20</td></tr>
          <tr><td>INV005</td><td>Flipkart</td><td>Mouse</td><td>15</td></tr>
          <tr><td>INV006</td><td>Reliance Retail</td><td>Monitor</td><td>9</td></tr>
          <tr><td>INV007</td><td>Croma</td><td>Webcam</td><td>6</td></tr>
          <tr><td>INV008</td><td>Amazon</td><td>Laptop Stand</td><td>11</td></tr>
          <tr><td>INV009</td><td>Vijay Sales</td><td>Headphones</td><td>12</td></tr>
          <tr><td>INV010</td><td>Reliance Digital</td><td>Tablet</td><td>7</td></tr>
          <tr><td>INV011</td><td>Tata Cliq</td><td>SSD</td><td>13</td></tr>
          <tr><td>INV012</td><td>JioMart</td><td>Printer</td><td>4</td></tr>
          <tr><td>INV013</td><td>Shopify Store</td><td>Router</td><td>14</td></tr>
          <tr><td>INV014</td><td>Electronics Hub</td><td>Keyboard</td><td>18</td></tr>
          <tr><td>INV015</td><td>IT Solutions</td><td>Monitor</td><td>9</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default Sales;