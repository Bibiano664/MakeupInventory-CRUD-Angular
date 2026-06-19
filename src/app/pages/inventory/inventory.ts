import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../interfaces/product.interface';
import { MovementType } from '../../interfaces/movement.interface';
import { ProductService } from '../../services/product';
import { InventoryService } from '../../services/inventory';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [AsyncPipe, FormsModule],
  templateUrl: './inventory.html'
})
export class InventoryComponent {
  private readonly productService = inject(ProductService);
  private readonly inventoryService = inject(InventoryService);

  products$ = this.productService.getProducts();
  movements$ = this.inventoryService.getMovements();
  products: Product[] = [];

  selectedProductId = 1;
  movementType: MovementType = 'Entrada';
  quantity = 1;
  notes = '';
  types: MovementType[] = ['Entrada', 'Salida', 'Ajuste'];

  constructor() {
    this.products$.subscribe(products => {
      this.products = products;
      if (products.length && !products.some(product => product.id === Number(this.selectedProductId))) {
        this.selectedProductId = products[0].id;
      }
    });
  }

  registerMovement(): void {
    const product = this.products.find(item => item.id === Number(this.selectedProductId));
    if (!product || this.quantity < 0) { return; }

    this.inventoryService.registerMovement(
      product.id,
      product.name,
      this.movementType,
      Number(this.quantity),
      this.notes || 'Movimiento registrado desde el panel.'
    );

    this.quantity = 1;
    this.notes = '';
  }
}
