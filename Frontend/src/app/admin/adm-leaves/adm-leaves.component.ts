import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-adm-leaves',
  imports: [CommonModule,FormsModule],
  templateUrl:'./adm-leaves.component.html',
  styleUrl:'./adm-leaves.component.css'
})

  // private addLeaveType = 



export class AdmLeavesComponent {

  leaveData = {
    employeeName: '',
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
  };

  // Leave Types
  leaveTypes: any[] = [
    { name: 'Sick Leave', description: 'For medical purposes' },
    { name: 'Casual Leave', description: 'For personal reasons' },
  ];

  // New Leave Type
  newLeaveType = {
    name: '',
    description: '',
  };

  // Success Message
  successMessage = '';

  // Submit Leave
  submitLeave() {
    if (this.leaveData.employeeName && this.leaveData.leaveType) {
      console.log('Leave Application Submitted:', this.leaveData);
      this.successMessage = 'Leave application submitted successfully!';
      this.leaveData = { employeeName: '', leaveType: '', startDate: '', endDate: '', reason: '' };
    }
  }

  // Add Leave Type
  addLeaveType() {
    if (this.newLeaveType.name && this.newLeaveType.description) {
      this.leaveTypes.push({ ...this.newLeaveType });
      this.newLeaveType = { name: '', description: '' };
    }
  }

  // Edit Leave Type
  editLeaveType(index: number) {
    this.newLeaveType = { ...this.leaveTypes[index] };
    this.leaveTypes.splice(index, 1);
  }

  // Delete Leave Type
  deleteLeaveType(index: number) {
    this.leaveTypes.splice(index, 1);
  }
}