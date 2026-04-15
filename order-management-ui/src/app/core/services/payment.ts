import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({ providedIn: 'root' })
export class PaymentService {

  constructor(private api: ApiService) {}

  getPayments() {
    return this.api.get('/payments');
  }

  getTotal(userId: number) {
    return this.api.get(`/payments/total/${userId}`);
  }
}