import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductForm } from '../../components/product-form/product-form';
import { SearchBar } from '../../components/search-bar/search-bar';
import { ConfirmDialog } from '../../components/confirm-dialog/confirm-dialog';
import { Product } from '../../interfaces/product.interface';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [AsyncPipe, ProductCard, ProductForm, SearchBar, ConfirmDialog],
  templateUrl: './products.html'
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);

  searchQuery = '';
  showForm = false;
  selectedProduct: Product | null = null;
  productIdToDelete: number | null = null;

  products$ = this.productService.getProducts();
  filteredProducts$ = this.products$.pipe(map(products => this.filterProducts(products)));

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.filteredProducts$ = this.products$.pipe(map(products => this.filterProducts(products)));
  }

  openCreateForm(): void {
    this.selectedProduct = null;
    this.showForm = true;
  }

  openEditForm(product: Product): void {
    this.selectedProduct = product;
    this.showForm = true;
  }

  saveProduct(product: Product | Omit<Product, 'id'>): void {
    if ('id' in product) {
      this.productService.updateProduct(product);
    } else {
      this.productService.addProduct(product);
    }
    this.closeForm();
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedProduct = null;
  }

  askDeleteProduct(id: number): void {
    this.productIdToDelete = id;
  }

  confirmDelete(): void {
    if (this.productIdToDelete !== null) {
      this.productService.deleteProduct(this.productIdToDelete);
    }
    this.productIdToDelete = null;
  }

  toggleFavorite(id: number): void {
    this.productService.toggleFavorite(id);
  }

  private filterProducts(products: Product[]): Product[] {
    const query = this.searchQuery.toLowerCase().trim();
    if (!query) { return products; }

    return products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.shade.toLowerCase().includes(query)
    );
  }
}
