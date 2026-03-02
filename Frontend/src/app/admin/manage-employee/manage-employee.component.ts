import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscriber } from 'rxjs';
import { ActivatedRoute, RouterLink } from '@angular/router';




interface Employee {
  employeeId: string;
  employeeName: string;
  employeeEmailId: string;
  employeeDepartment: string;
  gender: string;
  leaves: any;  // Modify this type according to your actual response structure
}

@Component({
  selector: 'app-manage-employee',
  imports:[CommonModule,FormsModule,RouterLink],
  templateUrl: './manage-employee.component.html',
  styleUrls: ['./manage-employee.component.css']
})
export class ManageEmployeeComponent {
  employees: Employee[] = [];
  searchText: string = '';
  isModalOpen: boolean = false;
  modalTitle: string = '';
  selectedEmployee: Employee = { employeeId: '', employeeName: '', employeeEmailId: '', employeeDepartment: '', gender: '', leaves: null };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchEmployees(); // Fetch the employee data on component initialization
  }

  private employeeDeleteApi = 'http://localhost:8080/employee/delete';

  fetchEmployees() {
    this.http.get<Employee[]>('http://localhost:8080/show/employees')
      .subscribe(
        (response) => {
          this.employees = response;
        },
        (error) => {
          console.error('Error fetching employee data:', error);
        }
      );
  }

  filteredEmployees() {
    if (!this.searchText) {
      return this.employees;
    }
    return this.employees.filter(employee =>
      employee.employeeName.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  onAddEmployee() {
    this.modalTitle = 'Add Employee';
    this.selectedEmployee = { employeeId: '', employeeName: '', employeeEmailId: '', employeeDepartment: '', gender: '', leaves: null };
    this.isModalOpen = true;
  }


  onDeleteEmployee(employeeId: string): void {
    if (confirm(`Are you sure you want to delete Employee ID ${employeeId}?`)) {
      this.http.delete(`${this.employeeDeleteApi}?employeeId=${employeeId}`, { responseType: 'text' }).subscribe({
        next: (response) => {
          alert(response); // Show success message from backend
          console.log('Delete Response:', response);
          this.fetchEmployees(); // Refresh employee list
        },
        error: (error) => {
          console.error('Error deleting employee:', error);
          alert(error.error || "Failed to delete employee.");
        }
      });
    }
  }
  
  closeModal() {
    this.isModalOpen = false;
    this.selectedEmployee = { employeeId: '', employeeName: '', employeeEmailId: '', employeeDepartment: '', gender: '', leaves: null };
  }
  showEmployeeDetails(employeeId: any){
    console.log(employeeId);
  }
}
