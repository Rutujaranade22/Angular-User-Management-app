import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from '../../services/employee';
import { EmployeeCardComponent } from '../employee-card/employee-card';
import { EmployeeFormComponent } from '../employee-form/employee-form';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../filter.pipe-pipe';
 @Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EmployeeCardComponent, EmployeeFormComponent,FilterPipe],
  template: `
    <div class="container">
      <h3 class="text-center my-3">Employee Management</h3>

      <!-- Search -->
      <input type="text" class="form-control mb-3" [(ngModel)]="searchText" placeholder="Search by name...">

      <!-- Form -->
      <app-employee-form [formData]="selectedEmployee" (save)="saveEmployee($event)"></app-employee-form>

      <!-- List -->
      <div>
        <app-employee-card 
          *ngFor="let emp of employees | filter:searchText"
          [employee]="emp"
          (edit)="editEmployee($event)"
          (delete)="deleteEmployee($event)">
        </app-employee-card>
      </div>
    </div>
  `
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  selectedEmployee: Employee = { name: '', email: '', phone: '', salary: 0 };
  searchText: string = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe(data => {
      // Fake API doesn’t return salary, so add dummy salaries
      this.employees = data.map((emp, i) => ({
        ...emp,
        salary: (i + 1) * 10000
      }));
    });
  }

  saveEmployee(emp: Employee) {
    if (emp.id) {
      this.employeeService.updateEmployee(emp).subscribe(() => this.loadEmployees());
    } else {
      this.employeeService.addEmployee(emp).subscribe(() => this.loadEmployees());
    }
  }

  editEmployee(emp: Employee) {
    this.selectedEmployee = { ...emp };
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe(() => this.loadEmployees());
  }
}
