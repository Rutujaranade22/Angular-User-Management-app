import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="submitForm()" class="p-3 border rounded mb-3 bg-light">
      <div class="mb-2">
        <input type="text" class="form-control" [(ngModel)]="formData.name" name="name" placeholder="Name" required>
      </div>
      <div class="mb-2">
        <input type="email" class="form-control" [(ngModel)]="formData.email" name="email" placeholder="Email" required>
      </div>
      <div class="mb-2">
        <input type="text" class="form-control" [(ngModel)]="formData.phone" name="phone" placeholder="Phone" required>
      </div>
      <div class="mb-2">
        <input type="number" class="form-control" [(ngModel)]="formData.salary" name="salary" placeholder="Salary" required>
      </div>
      <button type="submit" class="btn btn-success me-2">{{ formData.id ? 'Update' : 'Add' }}</button>
      <button type="button" class="btn btn-secondary" (click)="resetForm()">Clear</button>
    </form>
  `
})
export class EmployeeFormComponent {
  @Input() formData: Employee = { name: '', email: '', phone: '', salary: 0 };
  @Output() save = new EventEmitter<Employee>();

  submitForm() {
    this.save.emit(this.formData);
    this.resetForm();
  }

  resetForm() {
    this.formData = { name: '', email: '', phone: '', salary: 0 };
  }
}
