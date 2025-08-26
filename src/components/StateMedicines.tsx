import React, { useState, useRef, useCallback, useMemo } from "react";
import { Medicine, InventoryItem } from "../types/Medicine";

interface StateMedicinesProps {
  stateMedicines: Medicine[];
  setStateMedicines: React.Dispatch<React.SetStateAction<Medicine[]>>;
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
}

const StateMedicines: React.FC<StateMedicinesProps> = ({
  stateMedicines,
  setStateMedicines,
  inventory,
  setInventory,
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedMedicineId, setSelectedMedicineId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [displayedMedicines, setDisplayedMedicines] = useState(5);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const itemsPerPage = 5;
  const observerRef = useRef<IntersectionObserver | null>(null);

  const handleAddToInventory = () => {
    if (!selectedMedicineId || !quantity || parseInt(quantity) <= 0) {
      alert("Please select a medicine and enter a valid quantity");
      return;
    }

    const selectedMedicine = stateMedicines.find(
      (m) => m.id === selectedMedicineId
    );
    if (!selectedMedicine) return;

    const existingItem = inventory.find(
      (item) => item.medicine.id === selectedMedicineId
    );

    if (existingItem) {
      // Update existing inventory item
      setInventory((prev) =>
        prev.map((item) =>
          item.medicine.id === selectedMedicineId
            ? { ...item, quantity: item.quantity + parseInt(quantity) }
            : item
        )
      );
    } else {
      // Add new inventory item
      setInventory((prev) => [
        ...prev,
        {
          medicine: selectedMedicine,
          quantity: parseInt(quantity),
        },
      ]);
    }

    // Reset form and close popup
    setSelectedMedicineId("");
    setQuantity("");
    setShowPopup(false);
  };

  const handleRemoveFromState = (medicineId: string) => {
    setStateMedicines((prev) => prev.filter((m) => m.id !== medicineId));
  };

  // Get displayed medicines for infinite scroll
  const medicinesToShow = useMemo(() => {
    return stateMedicines.slice(0, displayedMedicines);
  }, [stateMedicines, displayedMedicines]);

  // Intersection Observer for infinite scroll in popup
  const lastElementRef = useCallback(
    (node: HTMLDivElement) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (
          entries[0].isIntersecting &&
          displayedMedicines < stateMedicines.length &&
          !isLoadingMore
        ) {
          setIsLoadingMore(true);

          // Simulate API delay
          setTimeout(() => {
            setDisplayedMedicines((prev) =>
              Math.min(prev + itemsPerPage, stateMedicines.length)
            );
            setIsLoadingMore(false);
          }, 800);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [displayedMedicines, stateMedicines.length, itemsPerPage, isLoadingMore]
  );

  // Reset displayed medicines when popup opens
  const handleOpenPopup = () => {
    setShowPopup(true);
    setDisplayedMedicines(5);
    setSelectedMedicineId("");
    setQuantity("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <h1>State Medicines</h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={handleOpenPopup}
          disabled={stateMedicines.length === 0}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: stateMedicines.length === 0 ? "not-allowed" : "pointer",
            opacity: stateMedicines.length === 0 ? 0.6 : 1,
          }}
        >
          Add Medicine to Inventory
        </button>
      </div>

      {stateMedicines.length === 0 ? (
        <p>
          No medicines selected. Go to the Search page to add medicines to
          state.
        </p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th
                style={{
                  padding: "10px",
                  border: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                Name
              </th>
              <th
                style={{
                  padding: "10px",
                  border: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                NDC
              </th>
              <th
                style={{
                  padding: "10px",
                  border: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                ID
              </th>
              <th
                style={{
                  padding: "10px",
                  border: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                External ID
              </th>
              <th
                style={{
                  padding: "10px",
                  border: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {stateMedicines.map((medicine) => (
              <tr key={medicine.id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {medicine.name}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {medicine.ndc}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {medicine.id}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {medicine.external_id}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => handleRemoveFromState(medicine.id)}
                    style={{
                      padding: "5px 10px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Add to Inventory Popup */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "8px",
              minWidth: "400px",
            }}
          >
            <h2>Add Medicine to Inventory</h2>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px" }}>
                Select Medicine:
              </label>
              <div
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  maxHeight: "200px",
                  overflowY: "auto",
                  backgroundColor: "white",
                }}
              >
                {medicinesToShow.length > 0 ? (
                  medicinesToShow.map((medicine, index) => {
                    const isSelected = selectedMedicineId === medicine.id;
                    const isLast = medicinesToShow.length === index + 1;

                    return (
                      <div
                        key={medicine.id}
                        ref={isLast ? lastElementRef : null}
                        onClick={() => setSelectedMedicineId(medicine.id)}
                        style={{
                          padding: "10px",
                          cursor: "pointer",
                          backgroundColor: isSelected
                            ? "#007bff"
                            : "transparent",
                          color: isSelected ? "white" : "black",
                          borderBottom: "1px solid #eee",
                          transition: "background-color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor = "#f8f9fa";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }
                        }}
                      >
                        <div style={{ fontWeight: "bold" }}>
                          {medicine.name}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.7 }}>
                          NDC: {medicine.ndc} | ID: {medicine.id}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div
                    style={{
                      padding: "10px",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    No medicines available
                  </div>
                )}

                {isLoadingMore && (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "15px",
                      color: "#666",
                      fontStyle: "italic",
                    }}
                  >
                    <div style={{ marginBottom: "10px" }}>
                      Loading more medicines...
                    </div>
                    <div
                      style={{
                        width: "16px",
                        height: "16px",
                        border: "2px solid #f3f3f3",
                        borderTop: "2px solid #007bff",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite",
                        margin: "0 auto",
                      }}
                    ></div>
                  </div>
                )}

                {displayedMedicines >= stateMedicines.length &&
                  stateMedicines.length > 0 && (
                    <div
                      style={{
                        textAlign: "center",
                        padding: "10px",
                        color: "#666",
                        fontStyle: "italic",
                        fontSize: "12px",
                      }}
                    >
                      All medicines loaded ({medicinesToShow.length} of{" "}
                      {stateMedicines.length})
                    </div>
                  )}
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "5px" }}>
                Quantity:
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div style={{ textAlign: "right" }}>
              <button
                onClick={() => {
                  setShowPopup(false);
                  setSelectedMedicineId("");
                  setQuantity("");
                }}
                style={{
                  marginRight: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddToInventory}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Add to Inventory
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StateMedicines;
