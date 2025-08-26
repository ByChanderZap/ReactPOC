export interface Medicine {
  name: string;
  ndc: string;
  id: string;
  external_id: string;
}

export interface InventoryItem {
  medicine: Medicine;
  quantity: number;
}
