import { Component, OnInit } from '@angular/core';
import { DataServiceService } from '../../data-service.service';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-emp-header',
  imports:[RouterLink],
  templateUrl: './emp-header.component.html',
  styleUrl: './emp-header.component.css'
})
export class EmpHeaderComponent implements OnInit {
logout() {
throw new Error('Method not implemented.');
}
  employeeId: string = '';
  employeeName: string = '';

  constructor(private dataService: DataServiceService) {}

  ngOnInit() {
    // Fetch the logged-in employee details
    const employeeData = localStorage.getItem('employee');

    if (employeeData) {
      const employee = JSON.parse(employeeData);
      this.employeeId = employee.employeeId; 
      this.employeeName = employee.employeeName; 
    } else {
      alert('Employee not logged in. Please log in first.');
    }
  }
}
