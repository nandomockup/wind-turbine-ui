import { Component, signal } from '@angular/core';
import { WorkOrdersTableComponent } from './work-orders-table.component';

@Component({
  selector: 'app-root',
  imports: [WorkOrdersTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('work-orders-ui');
}
