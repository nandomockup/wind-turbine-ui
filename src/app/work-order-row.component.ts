import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { WorkOrder } from './work-orders-table.component';

@Component({
  selector: 'work-order-row',
  standalone: true,
  template: `
    <ng-container>
      <td>{{ workOrder.workOrderNumber }}</td>
      <td>{{ workOrder.turbineId }}</td>
      <td>{{ workOrder.description }}</td>
      <td>{{ workOrder.status }}</td>
    </ng-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrderRowComponent {
  @Input({ required: true }) workOrder!: WorkOrder;
}
