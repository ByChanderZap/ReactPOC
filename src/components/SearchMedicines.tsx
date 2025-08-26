import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import { Medicine } from "../types/Medicine";
import { mockMedicines } from "../data/mockData";

interface SearchMedicinesProps {
  stateMedicines: Medicine[];
  setStateMedicines: React.Dispatch<React.SetStateAction<Medicine[]>>;
}

const SearchMedicines: React.FC<SearchMedicinesProps> = ({
  stateMedicines,
  setStateMedicines,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [displayedItems, setDisplayedItems] = useState(5);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const itemsPerPage = 5;
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<HTMLDivElement>(null);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setDisplayedItems(5);
    }, 3000);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredMedicines = useMemo(() => {
    if (!debouncedSearchTerm) return [];

    return mockMedicines.filter(
      (medicine) =>
        medicine.name
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase()) ||
        medicine.ndc.includes(debouncedSearchTerm)
    );
  }, [debouncedSearchTerm]);

  // Get displayed medicines for infinite scroll
  const displayedMedicines = useMemo(() => {
    return filteredMedicines.slice(0, displayedItems);
  }, [filteredMedicines, displayedItems]);

  // Intersection Observer for infinite scroll
  const lastElementRef = useCallback(
    (node: HTMLTableRowElement) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (
          entries[0].isIntersecting &&
          displayedItems < filteredMedicines.length &&
          !isLoadingMore
        ) {
          setIsLoadingMore(true);

          // Simulate API delay
          setTimeout(() => {
            setDisplayedItems((prev) =>
              Math.min(prev + itemsPerPage, filteredMedicines.length)
            );
            setIsLoadingMore(false);
          }, 800);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [displayedItems, filteredMedicines.length, itemsPerPage, isLoadingMore]
  );

  const handleCheckboxChange = (medicine: Medicine, checked: boolean) => {
    if (checked) {
      setStateMedicines((prev) => [...prev, medicine]);
    } else {
      setStateMedicines((prev) => prev.filter((m) => m.id !== medicine.id));
    }
  };

  const isMedicineInState = (medicine: Medicine) => {
    return stateMedicines.some((m) => m.id === medicine.id);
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
      <h1>Search Medicines</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search medicines by name or NDC..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>

      {debouncedSearchTerm && (
        <div>
          <h3>Search Results ({filteredMedicines.length} found)</h3>

          {displayedMedicines.length > 0 ? (
            <div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "20px",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#f0f0f0" }}>
                    <th
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "left",
                      }}
                    >
                      Select
                    </th>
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
                  </tr>
                </thead>
                <tbody>
                  {displayedMedicines.map((medicine, index) => {
                    // Add ref to last element for intersection observer
                    if (displayedMedicines.length === index + 1) {
                      return (
                        <tr
                          key={medicine.id}
                          ref={lastElementRef}
                          style={{ padding: "10px", border: "1px solid #ddd" }}
                        >
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={isMedicineInState(medicine)}
                              onChange={(e) =>
                                handleCheckboxChange(medicine, e.target.checked)
                              }
                            />
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.name}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.ndc}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.id}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.external_id}
                          </td>
                        </tr>
                      );
                    } else {
                      return (
                        <tr key={medicine.id}>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={isMedicineInState(medicine)}
                              onChange={(e) =>
                                handleCheckboxChange(medicine, e.target.checked)
                              }
                            />
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.name}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.ndc}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.id}
                          </td>
                          <td
                            style={{
                              padding: "10px",
                              border: "1px solid #ddd",
                            }}
                          >
                            {medicine.external_id}
                          </td>
                        </tr>
                      );
                    }
                  })}
                </tbody>
              </table>

              {displayedItems < filteredMedicines.length && (
                <div
                  ref={loadingRef}
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#666",
                    fontStyle: "italic",
                  }}
                >
                  {isLoadingMore ? (
                    <div>
                      <div style={{ marginBottom: "10px" }}>
                        Loading more medicines...
                      </div>
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          border: "2px solid #f3f3f3",
                          borderTop: "2px solid #007bff",
                          borderRadius: "50%",
                          animation: "spin 1s linear infinite",
                          margin: "0 auto",
                        }}
                      ></div>
                    </div>
                  ) : (
                    "Scroll down to load more..."
                  )}
                </div>
              )}

              {displayedItems >= filteredMedicines.length &&
                filteredMedicines.length > 0 && (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "20px",
                      color: "#666",
                      fontStyle: "italic",
                    }}
                  >
                    All results loaded ({displayedMedicines.length} of{" "}
                    {filteredMedicines.length})
                  </div>
                )}
            </div>
          ) : (
            <p>No medicines found matching your search.</p>
          )}
        </div>
      )}

      {!debouncedSearchTerm && (
        <p>Start typing in the search bar to find medicines.</p>
      )}
    </div>
  );
};

export default SearchMedicines;
