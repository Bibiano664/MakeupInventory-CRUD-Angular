export type MovementType = 'Entrada' | 'Salida' | 'Ajuste';

export interface InventoryMovement {
  id: number;
  productId: number;
  productName: string;
  type: MovementType;
  quantity: number;
  date: string;
  notes: string;
}
