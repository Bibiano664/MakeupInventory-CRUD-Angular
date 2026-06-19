import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html'
})
export class ProductCard {
  @Input({ required: true }) product!: Product;
  @Output() edit = new EventEmitter<Product>();
  @Output() remove = new EventEmitter<number>();
  @Output() favorite = new EventEmitter<number>();

  get statusLabel(): string {
    if (this.product.stock === 0) { return 'Agotado'; }
    if (this.product.stock <= this.product.minStock) { return 'Bajo stock'; }
    return 'Disponible';
  }

  get statusClass(): string {
    if (this.product.stock === 0) { return 'bg-red-50 text-red-700 ring-red-100'; }
    if (this.product.stock <= this.product.minStock) { return 'bg-amber-50 text-amber-700 ring-amber-100'; }
    return 'bg-emerald-50 text-emerald-700 ring-emerald-100';
  }
}
