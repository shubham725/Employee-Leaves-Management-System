import { Component, OnInit } from '@angular/core';
import { DataServiceService } from '../../data-service.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-emp-dashboard',
  imports: [CommonModule,RouterLink],
  templateUrl: './emp-dashboard.component.html',
  styleUrl: './emp-dashboard.component.css'
})
export class EmpDashboardComponent implements OnInit {

  holidayList = [
    { date: '2025-01-01', name: 'New Year’s Day', type: 'Public Holiday' },
    { date: '2025-03-29', name: 'Good Friday', type: 'Public Holiday' },
    { date: '2025-07-04', name: 'Independence Day', type: 'Public Holiday' },
    { date: '2025-12-25', name: 'Christmas Day', type: 'Public Holiday' },
    { date: '2025-06-15', name: 'Summer Vacation', type: 'Vacation' },
    { date: '2025-10-01', name: 'Personal Leave', type: 'Personal Leave' }
  ];
  employeeId: string = '';
  employeeName: string = '';
  employee: any = {};
approvedLeaves: any;
pendingLeaves: any;
totalEmployee: any;
rejectedLeaves: any;

   

  constructor(private dataService: DataServiceService) {}

  ngOnInit(): void {

    const employeeData = localStorage.getItem('employee');
    if (employeeData) {
      this.employee = JSON.parse(employeeData);
      this.employeeId = this.employee.employeeId;
      this.employeeName = this.employee.employeeName;
    } else {
      alert('Employee not logged in. Please log in first.');
    }
  }

  getLeavePercentage(days: number): string {
    return (days / 10) * 100 + '%'; // Assuming max leave quota is 10
  }
}

