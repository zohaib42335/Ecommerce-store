import { Injectable } from '@angular/core';
import { Order } from '../models/order';
import { ApiService } from './api-service';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private api: ApiService) {}


getOrders() {
return this.api.get<Order[]>('/orders');
}


placeOrder(order: Partial<Order>) {
return this.api.post<Order>('/orders', order);
}
  
}
