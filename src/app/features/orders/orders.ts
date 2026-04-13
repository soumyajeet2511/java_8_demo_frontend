import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order';

@Component({
  standalone: true,
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.html'
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];

  constructor(private service: OrderService,private cd: ChangeDetectorRef) { }

  ngOnInit() {
    this.service.getOrders().subscribe((res: any) => {
      console.log('Orders:', res); // 👈 check this
      this.orders = res;
       this.cd.detectChanges();
    });
  }
}