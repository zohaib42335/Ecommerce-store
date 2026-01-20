import { Component, inject } from '@angular/core';
import { Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CartService } from '../../../services/cart-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  
  
   private fb = inject(FormBuilder);
  private cart = inject(CartService);

  form = this.fb.group({
address: ['', Validators.required]
});


placeOrder() {
if (this.form.invalid) return;
this.cart.clearCart();
alert('Order placed successfully');
}

}
