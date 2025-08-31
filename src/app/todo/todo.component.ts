import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../core/service/dashboard.service';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
  standalone: true
})
export class TodoComponent implements OnInit {
  public todoList: any = [];
  public backup: any = [];
  constructor(private dashboardService: DashboardService) { }
  ngOnInit(): void {
    this.dashboardService.getDashboard().subscribe(res => {
      this.todoList = res;
      this.backup = res;
      console.log(res)
    })
  }
  changeSelection(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.todoList = [...this.backup];
    if (value != 'all') {
      this.todoList = this.todoList.filter((to: any) => to.completed.toString() == value.toString())
    }
  }
}