import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Product } from '../interfaces/product.interface';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'makeupinventory_products';
  private readonly productsSubject = new BehaviorSubject<Product[]>(this.loadInitialProducts());
  readonly products$ = this.productsSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getLowStockProducts(): Observable<Product[]> {
    return this.products$.pipe(
      map(products => products.filter(product => product.stock <= product.minStock))
    );
  }

  getProductById(id: number): Product | undefined {
    return this.productsSubject.value.find(product => product.id === id);
  }

  addProduct(product: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      ...product,
      id: Date.now()
    };
    this.saveProducts([newProduct, ...this.productsSubject.value]);
  }

  updateProduct(updatedProduct: Product): void {
    const products = this.productsSubject.value.map(product =>
      product.id === updatedProduct.id ? updatedProduct : product
    );
    this.saveProducts(products);
  }

  deleteProduct(id: number): void {
    const products = this.productsSubject.value.filter(product => product.id !== id);
    this.saveProducts(products);
  }

  updateStock(productId: number, stock: number): void {
    const product = this.getProductById(productId);
    if (!product) { return; }
    this.updateProduct({ ...product, stock: Math.max(0, stock) });
  }

  toggleFavorite(productId: number): void {
    const product = this.getProductById(productId);
    if (!product) { return; }
    this.updateProduct({ ...product, favorite: !product.favorite });
  }

  private saveProducts(products: Product[]): void {
    this.productsSubject.next(products);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, JSON.stringify(products));
    }
  }

  private loadInitialProducts(): Product[] {
    if (isPlatformBrowser(this.platformId)) {
      const savedProducts = localStorage.getItem(this.storageKey);
      if (savedProducts) {
        return JSON.parse(savedProducts) as Product[];
      }
    }

    return [
      {
        id: 1,
        name: 'Base Fit Me Matte',
        brand: 'Maybelline',
        category: 'Base',
        shade: '220 Natural Beige',
        price: 189,
        stock: 14,
        minStock: 5,
        expirationDate: '2027-04-15',
        imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
        description: 'Base de maquillaje para piel normal a grasa con acabado mate.',
        favorite: true
      },
      {
        id: 2,
        name: 'Labial SuperStay',
        brand: 'Maybelline',
        category: 'Labial',
        shade: 'Pioneer',
        price: 165,
        stock: 3,
        minStock: 6,
        expirationDate: '2026-12-20',
        imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop',
        description: 'Labial líquido de larga duración en tono rojo intenso.',
        favorite: false
      },
      {
        id: 3,
        name: 'Paleta Nude Obsessions',
        brand: 'Huda Beauty',
        category: 'Sombras',
        shade: 'Medium',
        price: 620,
        stock: 8,
        minStock: 4,
        expirationDate: '2028-01-10',
        imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
        description: 'Paleta compacta con tonos cálidos para looks de día y noche.',
        favorite: true
      },
      {
        id: 4,
        name: 'Set de Brochas Pro',
        brand: 'Real Techniques',
        category: 'Brochas',
        shade: 'Rosa',
        price: 410,
        stock: 0,
        minStock: 3,
        expirationDate: '2030-01-01',
        imageUrl: 'https://images.unsplash.com/photo-1625093525884-6369ef1d47be?q=80&w=800&auto=format&fit=crop',
        description: 'Set básico de brochas para rostro, ojos y difuminado.',
        favorite: false
      }
    ];
  }
}
