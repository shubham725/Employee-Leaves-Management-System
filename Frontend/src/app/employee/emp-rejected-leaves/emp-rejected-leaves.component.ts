import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DataServiceService } from '../../data-service.service';
import { Subscription } from 'rxjs';

interface Leave {
  leaveId: number;
  reasonOfAbsence: string;
  startDate: string;
  endDate: string;
  status: string;
}
@Component({
  selector: 'app-emp-rejected-leaves',
  imports: [CommonModule],
  templateUrl: './emp-rejected-leaves.component.html',
  styleUrl: './emp-rejected-leaves.component.css'
})
export class EmpRejectedLeavesComponent implements OnInit {
  leaves: Leave[] = [];
  employeeId: string = '';
  employeeName: string = '';
  apiUrl: string = 'http://localhost:8080/show';
  
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const employeeData = localStorage.getItem('employee');
    if (employeeData) {
      const employee = JSON.parse(employeeData);
      this.employeeId = employee.employeeId;
      this.employeeName = employee.employeeName;
      this.fetchLeaves();
    } else {
      alert('Employee not logged in. Please log in first.');
    }
  }

  fetchLeaves(): void {
    this.http.get<{ leaves: Leave[] }>(`${this.apiUrl}/${this.employeeId}/employee`).subscribe(
      (response) => {
        // Filter only pending or unprocessed leaves
        this.leaves = (response.leaves || []).filter(leave => leave.status === 'REJECTED' || leave.status === null);
        console.log("Filtered Pending Leaves:", this.leaves); // Debugging
      },
      (error) => console.error('Error fetching leave data', error)
    );
}


  sortTable(column: keyof Leave): void {
    this.leaves.sort((a, b) => (a[column] > b[column] ? 1 : -1));
  }
}