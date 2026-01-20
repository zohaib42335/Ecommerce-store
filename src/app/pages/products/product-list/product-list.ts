import { AsyncPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { Observable } from 'rxjs';
import { ProductService } from '../../../services/product-service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,RouterLink,AsyncPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products$!: Observable<Product[]>;


constructor(private productService: ProductService) {}


ngOnInit() {
this.products$ = this.productService.getProducts();
}

}
