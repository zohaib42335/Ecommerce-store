import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Product } from '../../../models/product';
import { CartService } from '../../../services/cart-service';
import { ProductService } from '../../../services/product-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product$!: Observable<Product>;


constructor(
private route: ActivatedRoute,
private productService: ProductService,
private cart: CartService
) {}


ngOnInit() {
const id = Number(this.route.snapshot.paramMap.get('id'));
this.product$ = this.productService.getProduct(id);
}


addToCart(product: Product) {
this.cart.addToCart(product);
}

}
