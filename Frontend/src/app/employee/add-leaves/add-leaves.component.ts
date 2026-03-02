import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataServiceService } from '../../data-service.service';

@Component({
  selector: 'app-add-leaves',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-leaves.component.html',
  styleUrls: ['./add-leaves.component.css']  // Fixed typo here (use 'styleUrls' instead of 'styleUrl')
})
export class AddLeavesComponent implements OnInit {
  leaveRequest = {
    reasonOfAbsence: '',
    startDate: '',
    endDate: '',
    leaveType: { name: '' },
    employee: { employeeId: '' } // Initially empty
  };

  leaveTypes: any[] = [];

  constructor(private dataService: DataServiceService) {}

  ngOnInit(): void {
    // Get the employee data from localStorage
    const employeeData = localStorage.getItem('employee');

    if (employeeData) {
      const employee = JSON.parse(employeeData);
      this.leaveRequest.employee.employeeId = employee.employeeId; // Set employeeId directly to the leaveRequest
    } else {
      alert('Employee not logged in. Please log in first.');
    }
  
    // Fetch leave types from API
    this.dataService.getLeaveTypes().subscribe(
      (data) => {
        this.leaveTypes = data;
      },
      (error) => {
        console.error('Error fetching leave types:', error);
      }
    );
  }

  applyLeave(): void {
    // Display a confirmation dialog before applying for leave
    const confirmApply = confirm('Are you sure you want to apply for leave?');
  
    if (confirmApply) {
      console.log('Sending Leave Request:', JSON.stringify(this.leaveRequest));
      this.dataService.applyLeave(this.leaveRequest).subscribe(
        (response: string) => {
          console.log('API Response:', response);
          alert('Leave request submitted successfully!');
          this.resetForm();
        },
        (error) => {
          console.error('Error applying leave:', error);
          alert('Error: ' + (error.error?.message || 'Failed to submit leave request.'));
        }
      );
    } else {
      console.log('Leave request was not submitted.');
    }
  }
  

  resetForm(): void {
    this.leaveRequest = {
      reasonOfAbsence: '',
      startDate: '',
      endDate: '',
      leaveType: { name: '' },
      employee: { employeeId: '' } // Reset employee ID to empty
    };
  }
}
