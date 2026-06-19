import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductCategory } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.html'
})
export class ProductForm implements OnChanges {
  @Input() product: Product | null = null;
  @Output() save = new EventEmitter<Product | Omit<Product, 'id'>>();
  @Output() cancel = new EventEmitter<void>();

  categories: ProductCategory[] = ['Base', 'Labial', 'Sombras', 'Brochas', 'Skincare', 'Otro'];

  formProduct: Product | Omit<Product, 'id'> = this.createEmptyProduct();

  ngOnChanges(): void {
    this.formProduct = this.product ? { ...this.product } : this.createEmptyProduct();
  }

  submitForm(): void {
    this.save.emit({ ...this.formProduct });
    if (!this.product) {
      this.formProduct = this.createEmptyProduct();
    }
  }

  private createEmptyProduct(): Omit<Product, 'id'> {
    return {
      name: '',
      brand: '',
      category: 'Base',
      shade: '',
      price: 0,
      stock: 0,
      minStock: 3,
      expirationDate: '',
      imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
      description: '',
      favorite: false
    };
  }
}
