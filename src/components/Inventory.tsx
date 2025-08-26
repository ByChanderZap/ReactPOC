import React from "react";
import { InventoryItem } from "../types/Medicine";

interface InventoryProps {
  inventory: InventoryItem[];
}

const Inventory: React.FC<InventoryProps> = ({ inventory }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Inventory</h2>
      {inventory.length === 0 ? (
        <p>No medicines in inventory</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>NDC</th>
              <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>ID</th>
              <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>External ID</th>
              <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, index) => (
              <tr key={index}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.medicine.name}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.medicine.ndc}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.medicine.id}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.medicine.external_id}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Inventory;
