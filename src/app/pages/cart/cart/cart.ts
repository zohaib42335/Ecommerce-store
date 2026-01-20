import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../../services/cart-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule,RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
    private cart = inject(CartService);

  cartItems$ = this.cart.cartItems$;




remove(id: number) {
this.cart.removeFromCart(id);
}

}
