import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../../../models/order';
import { OrderService } from '../../../services/order-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-history',
  imports: [CommonModule],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css',
})
export class OrderHistory {

  orders$!: Observable<Order[]>;


constructor(private orderService: OrderService) {}


ngOnInit() {
this.orders$ = this.orderService.getOrders();
}

}
