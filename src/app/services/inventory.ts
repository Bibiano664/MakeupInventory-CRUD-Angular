import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { InventoryMovement, MovementType } from '../interfaces/movement.interface';
import { ProductService } from './product';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private readonly movementsSubject = new BehaviorSubject<InventoryMovement[]>([
    { id: 1, productId: 1, productName: 'Base Fit Me Matte', type: 'Entrada', quantity: 10, date: '2026-06-10', notes: 'Compra inicial de proveedor.' },
    { id: 2, productId: 2, productName: 'Labial SuperStay', type: 'Salida', quantity: 2, date: '2026-06-11', notes: 'Venta en sucursal.' },
    { id: 3, productId: 4, productName: 'Set de Brochas Pro', type: 'Salida', quantity: 3, date: '2026-06-12', notes: 'Producto agotado.' }
  ]);

  readonly movements$ = this.movementsSubject.asObservable();

  constructor(private readonly productService: ProductService) {}

  getMovements(): Observable<InventoryMovement[]> {
    return this.movements$;
  }

  registerMovement(productId: number, productName: string, type: MovementType, quantity: number, notes: string): void {
    const movement: InventoryMovement = {
      id: Date.now(),
      productId,
      productName,
      type,
      quantity,
      date: new Date().toISOString().substring(0, 10),
      notes
    };

    const product = this.productService.getProductById(productId);
    if (product) {
      const newStock = type === 'Entrada'
        ? product.stock + quantity
        : type === 'Salida'
          ? product.stock - quantity
          : quantity;
      this.productService.updateStock(productId, newStock);
    }

    this.movementsSubject.next([movement, ...this.movementsSubject.value]);
  }
}
