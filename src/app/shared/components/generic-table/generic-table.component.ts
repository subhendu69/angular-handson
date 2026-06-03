import { Component, Input } from '@angular/core';
import { tableAction, tableColumn, User } from 'src/app/model/user';

@Component({
  selector: 'app-generic-table',
  templateUrl: './generic-table.component.html',
  styleUrls: ['./generic-table.component.css'],
})
export class GenericTableComponent {
  @Input() data: User[] = [];
  @Input() columns: tableColumn[] = [];
  @Input() actions: tableAction[] = [];
  @Input() search: string = '';
  @Input() isLoading: boolean = false;
  constructor() {}
  get filteredData() {
    if (!this.search) {
      return this.data;
    }
    const lowerSearch = this.search.toLowerCase();
    return this.data.filter((item: any) =>
      this.columns.some((col) =>
        item[col.field]?.toString().toLowerCase().includes(lowerSearch),
      ),
    );
  }
  getActionIcon(action: string) {
    const foundAction = this.actions.find((a) => a.name === action);
    return foundAction ? foundAction.icon : '';
  }
  getColumnValue(item: any, column: tableColumn) {
    return item[column.field];
  }
  handleAction(action: tableAction, item: any) {
    console.log(action);
    if (action.onClick) {
      action.onClick(item);
    }
  }
}
