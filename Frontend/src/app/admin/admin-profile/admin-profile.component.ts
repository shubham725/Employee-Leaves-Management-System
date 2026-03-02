import { Component, OnInit } from '@angular/core';
import { DataServiceService } from '../../data-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-profile.component.html',
  styleUrl: './admin-profile.component.css'
})
export class AdminProfileComponent implements OnInit {
toggleAdminStatus() {
throw new Error('Method not implemented.');
}
  employeeId: string = '';
  employeeName: string = '';
  employee: any = {};

  constructor(private dataService: DataServiceService) {}

  ngOnInit() {
    // Fetch the logged-in employee details from local storage
    const employeeData = localStorage.getItem('employee');
    if (employeeData) {
      this.employee = JSON.parse(employeeData);
      this.employeeId = this.employee.employeeId;
      this.employeeName = this.employee.employeeName;
    } else {
      alert('Employee not logged in. Please log in first.');
    }
  }
}