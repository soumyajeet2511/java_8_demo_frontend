import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({ providedIn: 'root' })
export class OrderService {

  constructor(private api: ApiService) {}

  getOrders() {
    return this.api.get('/orders');
  }

  getOrdersByUser(userId: number) {
    return this.api.get(`/orders/user/${userId}`);
  }
}