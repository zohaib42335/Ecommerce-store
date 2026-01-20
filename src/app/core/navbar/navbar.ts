import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { AuthService } from '../../services/auth-service';
import { CartService } from '../../services/cart-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
   private cart = inject(CartService);
  private auth = inject(AuthService);

   cartItems$ = this.cart.cartItems$;
 cartCount$ = this.cart.cartItems$.pipe(
    map(items => items.length)
  );
  isLoggedIn$ = this.auth.userState$.pipe(map(user => !!user));


  logout() {
    this.auth.logout();
  }

}
