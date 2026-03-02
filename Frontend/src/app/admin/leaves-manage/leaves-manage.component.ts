import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Leave {
  leaveId: number;
  employeeName:string;
  reasonOfAbsence: string;
  startDate: string;
  endDate: string;
  status: string | null;
}

@Component({
  selector: 'app-leaves-manage',
  imports: [FormsModule, CommonModule],
  templateUrl: './leaves-manage.component.html',
  styleUrl: './leaves-manage.component.css'
})
export class LeavesManageComponent implements OnInit {
  leaveRequests: Leave[] = [];
  filteredLeaves: Leave[] = [];
  filterStatus = 'all';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAllLeaves();
  }

  fetchAllLeaves(status: string = 'all'): void {
    let url = `http://localhost:8080/leaves/admin/request/pending`;
    if (status !== 'all') {
      url = `http://localhost:8080/leaves/admin/request/pending?status=${status}`;
    }

    this.http.get<Leave[]>(url).subscribe({
      next: (response) => {
        console.log('Leave Requests:', response);
        this.leaveRequests = response;
        this.filteredLeaves = [...this.leaveRequests];
      },
      error: (error) => {
        console.error('Error fetching leave requests:', error);
        alert('Unable to fetch leave requests.');
      },
    });
  }

  approveLeave(leaveId: number): void {
    if (confirm(`Are you sure you want to approve Leave ID ${leaveId}?`)) {
      this.http.get(`http://localhost:8080/leaves/admin/request/approval?leaveId=${leaveId}`, { responseType: 'text' }).subscribe({
        next: () => {
          alert(`Leave ID ${leaveId} approved successfully.`);
          this.fetchAllLeaves(this.filterStatus);
        },
        error: (error) => {
          console.error('Error approving leave:', error);
          // Do not show an alert to the user, just log the error silently
        }
      });
    }
  }
  
  
  rejectLeave(leaveId: number): void {
    if (confirm(`Are you sure you want to reject Leave ID ${leaveId}?`)) {
      this.http.get(`http://localhost:8080/leaves/admin/request/rejection?leaveId=${leaveId}`, { responseType: 'text' }).subscribe({
        next: () => {
          alert(`Leave ID ${leaveId} rejected successfully.`);
          this.fetchAllLeaves(this.filterStatus);
        },
        error: (error) => {
          console.error('Error rejecting leave:', error);
          // Error is logged but not shown in an alert
        }
      });
    }
  }
  
  filterLeaves(): void {
    this.fetchAllLeaves(this.filterStatus);
  }

  getStatusBadgeClass(status: string | null): string {
    if (!status) {
      return 'badge bg-secondary';
    }

    switch (status.toLowerCase()) {
      case 'approved':
        return 'badge bg-success';
      case 'rejected':
        return 'badge bg-danger';
      case 'pending':
        return 'badge bg-warning';
      default:
        return 'badge bg-secondary';
    }
  }
}
