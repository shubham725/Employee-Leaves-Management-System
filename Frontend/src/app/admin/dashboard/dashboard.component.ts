import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports:[RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  private apiShowEmploteUrl = 'http://localhost:8080/show/employees'; // API
  private apiUrl = 'http://localhost:8080/leaves/admin/request'; // API endpoint for fetching all employee leaves
  public employeeCount: number = 0;
  public totalEmployee: number = 0;

  public pendingLeaves: number = 0;
  public approvedLeaves: number = 0;
  public totalLeaves: number = 0;
  public rejectedLeaves: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchEmployeeLeaves();
    this.fetchEmployeeCount();
  }

  fetchEmployeeCount(): void {
    this.http.get<any[]>(this.apiShowEmploteUrl).subscribe(
      (data) => {
        if (Array.isArray(data)) {
          // Assuming the API returns an array of employees
          this.employeeCount = data.length; // Get the length of the employee array
          this.totalEmployee = this.employeeCount; // Store the total employee count
        }
      },
      (error) => {
        console.error('Error fetching employee data', error);
      }
    );
  }

  fetchEmployeeLeaves(): void {
    this.http.get<any[]>(this.apiUrl).subscribe(
      (data) => {
        if (Array.isArray(data)) {
          // Calculate the total number of employees
          this.employeeCount = data.length;
      

          // Initialize counters for leave statuses
          this.pendingLeaves = 0;
          this.approvedLeaves = 0;
          this.rejectedLeaves = 0 ;

          // Iterate over each employee
          data.forEach((employee) => {
            employee.leaves.forEach((leave: { status: string; }) => {
              // Count total leaves
              this.totalLeaves++;

              // Count pending and approved leaves
              if (leave.status === 'PENDING') {
                this.pendingLeaves++;
              } else if (leave.status === 'APPROVED') {
                this.approvedLeaves++;
              }else if(leave.status === 'REJECTED'){
                this.rejectedLeaves++;
              }
            });
          });
        }
      },
      (error) => {
        console.error('Error fetching employee leave data', error);
      }
    );
  }
}
