import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Leave {
  leaveId: number;
  reasonOfAbsence: string;
  startDate: string;
  endDate: string;
  status: string;
}

@Component({
  selector: 'app-leaves-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaves-status.component.html',
  styleUrl: './leaves-status.component.css'
})
export class LeavesStatusComponent implements OnInit {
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
        this.leaves = response.leaves || [];
      },
      (error) => console.error('Error fetching leave data', error)
    );
  }

  sortTable(column: keyof Leave): void {
    this.leaves.sort((a, b) => (a[column] > b[column] ? 1 : -1));
  }
}