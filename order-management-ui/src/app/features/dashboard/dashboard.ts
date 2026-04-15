import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user';
import { OrderService } from '../../core/services/order';
import { PaymentService } from '../../core/services/payment';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="row text-center">
<span>Welcome Admin 👋</span>
    <div class="col-md-4">
      <div class="card bg-primary text-white p-3 shadow">
        <h5>Users</h5>
        <h2>{{users.length}}</h2>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card bg-success text-white p-3 shadow">
        <h5>Orders</h5>
        <h2>{{orders.length}}</h2>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card bg-warning text-white p-3 shadow">
        <h5>Payments</h5>
        <h2>{{payments.length}}</h2>
      </div>
    </div>

  </div>
  `
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  orders: any[] = [];
  payments: any[] = [];

  constructor(
    private userService: UserService,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.userService.getUsers().subscribe((res: any) => {
      this.users = res;
      this.cd.detectChanges();
    });
    this.orderService.getOrders().subscribe((res: any) => {
      this.orders = res;
      this.cd.detectChanges();
    });
    this.paymentService.getPayments().subscribe((res: any) => {
      this.payments = res;
      this.cd.detectChanges();
    });
    setTimeout(() => {
      this.createChart();
    }, 500);
  }
  createChart() {
    new Chart("chart", {
      type: 'bar',
      data: {
        labels: ['Users', 'Orders', 'Payments'],
        datasets: [{
          label: 'Count',
          data: [this.users.length, this.orders.length, this.payments.length]
        }]
      }
    });
  }
}