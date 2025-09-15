import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../services/employee';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card shadow-sm mb-3">
      <div class="card-body">
        <h5 class="card-title">{{ employee.name }}</h5>
        <p class="card-text">
          <strong>Email:</strong> {{ employee.email }} <br>
          <strong>Phone:</strong> {{ employee.phone }} <br>
          <strong>Salary:</strong> {{ employee.salary | currency:'INR' }}
        </p>
        <button class="btn btn-warning btn-sm me-2" (click)="onEdit()">Edit</button>
        <button class="btn btn-danger btn-sm" (click)="onDelete()">Delete</button>
      </div>
    </div>
  `
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;
  @Output() edit = new EventEmitter<Employee>();
  @Output() delete = new EventEmitter<number>();

  onEdit() {
    this.edit.emit(this.employee);
  }

  onDelete() {
    if (this.employee.id) {
      this.delete.emit(this.employee.id);
    }
  }
}
