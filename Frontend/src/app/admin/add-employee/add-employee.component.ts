import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs'; // For handling HTTP response

@Component({
  selector: 'app-add-employee',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit{
  employee = {
    employeeName: '',
    employeeEmailId: '',
    employeeDepartment: '',
    gender: '',
    adminStatus: false,  // Boolean for admin status
    user: {
      password: ''  // Nested object for user with password
    }

    
  };

  departments: any[] = [];

  constructor(private http: HttpClient) {
    
   }
   ngOnInit() {
    this.loadDepartments();
  }

   

  // API URL to add the employee
  private apiUrl: string = 'http://localhost:8080/employee/add';
  private showApiUrl : string = 'http://localhost:8080/department/show';
   loadDepartments() {
    this.http.get<any[]>(this.showApiUrl).subscribe(
      (data) => {
        console.log(data);  // Check the data structure in console
        this.departments = data;
      },
      (error) => {
        console.error('Error loading departments:', error);
      }
    );
    
  }

  onSubmit() {
    console.log('Employee Details:', this.employee);
  
    const employeePayload = {
      employeeName: this.employee.employeeName,
      employeeEmailId: this.employee.employeeEmailId,
      employeeDepartment: this.employee.employeeDepartment,
      gender: this.employee.gender,
      adminStatus: this.employee.adminStatus,
      user: {
        password: this.employee.user.password
      }
    };
  
    this.addEmployee(employeePayload).subscribe(
      (response) => {
        console.log('Employee added successfully:', response);
        alert(`Employee ${this.employee.employeeName} added successfully!`);
        this.resetForm();  // Reset the form after submission
      },
      (error) => {
        console.error('Error adding employee:', error);
        console.error('Error status:', error.status);  // Log status code
        console.error('Error message:', error.message);  // Log error message
        alert('There was an error adding the employee. Please try again.');
      }
    );
  }
  

  // Implement the resetForm method to clear the form
  resetForm() {
    this.employee = {
      employeeName: '',
      employeeEmailId: '',
      employeeDepartment: '',
      gender: '',
      adminStatus: false,
      user: { password: '' }
    };
  }

  // API call to add employee
  addEmployee(employee: any): Observable<any> {
    const headers = { 'Content-Type': 'application/json' };
    return this.http.post<any>(this.apiUrl, employee, { headers, responseType: 'text' as 'json' });

  }
}
