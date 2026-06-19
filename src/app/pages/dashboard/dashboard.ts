import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
  private readonly productService = inject(ProductService);

  products$ = this.productService.getProducts();
  totalProducts$ = this.products$.pipe(map(products => products.length));
  totalStock$ = this.products$.pipe(map(products => products.reduce((total, product) => total + product.stock, 0)));
  inventoryValue$ = this.products$.pipe(map(products => products.reduce((total, product) => total + product.price * product.stock, 0)));
  lowStock$ = this.productService.getLowStockProducts();
}
