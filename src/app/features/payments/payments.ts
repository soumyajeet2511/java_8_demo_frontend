import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../core/services/payment';

@Component({
  standalone: true,
  selector: 'app-payments',
  imports: [CommonModule],
  template: `
<h3>Payments</h3>

<table class="table table-striped">
  <tr>
    <th>ID</th>
    <th>Amount</th>
    <th>Status</th>
  </tr>

  <tr *ngFor="let p of payments">
    <td>{{p.id}}</td>
    <td>{{p.amount}}</td>
    <td>
      <span [class]="p.status === 'SUCCESS' ? 'text-success' : 'text-danger'">
        {{p.status}}
      </span>
    </td>
  </tr>
</table>
`
})
export class PaymentsComponent implements OnInit {

  payments: any[] = [];

  constructor(private service: PaymentService, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.service.getPayments().subscribe((res: any) => {
      this.payments = res;
      this.cd.detectChanges();
    });
  }
}