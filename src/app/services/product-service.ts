import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { ApiService } from './api-service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private api: ApiService) {}


getProducts() {
return this.api.get<Product[]>('/products');
}


getProduct(id: number) {
return this.api.get<Product>(`/products/${id}`);
}
  
}
