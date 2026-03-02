import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { DataServiceService } from '../../data-service.service';

@Component({
  selector: 'app-emp-details',
  imports: [CommonModule],
  templateUrl: './emp-details.component.html',
  styleUrl: './emp-details.component.css'
})
export class EmpDetailsComponent implements OnInit {
  employeeId: string = '';
  employee: any = null;

 
  constructor(private http: HttpClient, private dataService: DataServiceService) {}

  ngOnInit() {
    // Fetch the logged-in employee details
    const employeeData = localStorage.getItem('employee');

    if (employeeData) {
      try {
        const employee = JSON.parse(employeeData);
        this.employeeId = employee?.employeeId || '';

        if (this.employeeId) {
          console.log('Employee ID retrieved:', this.employeeId);
          this.fetchEmployeeDetails();
        } else {
          console.warn('Employee ID is missing in localStorage data.');
        }
      } catch (error) {
        console.error('Error parsing employee data:', error);
      }
    } else {
      console.warn('No Employee data found in localStorage.');
      alert('Employee not logged in. Please log in first.');
    }
  }

  fetchEmployeeDetails(): void {
    if (!this.employeeId) {
      console.warn('Cannot fetch details: Employee ID is empty.');
      return;
    }

    const apiUrl = `http://localhost:8080/show/${this.employeeId}/employee`;
    this.http.get(apiUrl).subscribe(
      (data: any) => {
        console.log('API Response:', data);
        if (data) {
          this.employee = data;
        } else {
          console.warn('Empty response received from API.');
        }
      },
      (error) => {
        console.error('Error fetching employee data:', error);
      }
    );
  }
}