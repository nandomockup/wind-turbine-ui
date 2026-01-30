import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
// import { WorkOrderRowComponent } from './work-order-row.component';

export interface WorkOrder {
  workOrderNumber: string;
  turbineId: string;
  description: string;
  status: string;
}

@Component({
  selector: 'work-orders-table',
  standalone: true,
  // imports: [WorkOrderRowComponent],
  templateUrl: './work-orders-table.component.html',
  styleUrls: ['./work-orders-table.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrdersTableComponent {
  workOrders = signal<WorkOrder[]>([]);
  loading = signal(true);

  constructor() {
    this.fetchWorkOrders();
  }

  fetchWorkOrders() {
    this.loading.set(true);
    fetch('http://localhost:5114/api/WorkOrders')
      .then(res => res.json())
      .then((data: WorkOrder[]) => {
        this.workOrders.set(data);
        this.loading.set(false);
      })
      .catch(() => this.loading.set(false));
  }
}
