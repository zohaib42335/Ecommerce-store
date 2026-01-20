import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart$ = new BehaviorSubject<CartItem[]>([]);


cartItems$ = this.cart$.asObservable();


addToCart(product: Product) {
const items = this.cart$.value;
const item = items.find(i => i.product.id === product.id);


if (item) item.quantity++;
else items.push({ product, quantity: 1 });


this.cart$.next([...items]);
}


removeFromCart(id: number) {
this.cart$.next(this.cart$.value.filter(i => i.product.id !== id));
}


clearCart() {
this.cart$.next([]);
}
  
}
