import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Medicine, InventoryItem } from "./types/Medicine";
import SearchMedicines from "./components/SearchMedicines";
import StateMedicines from "./components/StateMedicines";
import Inventory from "./components/Inventory";
import "./App.css";

function App() {
  const [stateMedicines, setStateMedicines] = useState<Medicine[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  return (
    <Router>
      <div className="App">
        <nav style={{ padding: "20px", backgroundColor: "#f0f0f0" }}>
          <Link
            to="/"
            style={{
              marginRight: "20px",
              textDecoration: "none",
              color: "#333",
            }}
          >
            Search Medicines
          </Link>
          <Link
            to="/state-medicines"
            style={{
              marginRight: "20px",
              textDecoration: "none",
              color: "#333",
            }}
          >
            State Medicines ({stateMedicines.length})
          </Link>
          <Link
            to="/inventory"
            style={{ textDecoration: "none", color: "#333" }}
          >
            Inventory ({inventory.length})
          </Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <SearchMedicines
                stateMedicines={stateMedicines}
                setStateMedicines={setStateMedicines}
              />
            }
          />
          <Route
            path="/state-medicines"
            element={
              <StateMedicines
                stateMedicines={stateMedicines}
                setStateMedicines={setStateMedicines}
                inventory={inventory}
                setInventory={setInventory}
              />
            }
          />
          <Route
            path="/inventory"
            element={<Inventory inventory={inventory} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
