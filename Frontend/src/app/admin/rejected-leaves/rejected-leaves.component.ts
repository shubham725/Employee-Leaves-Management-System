import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-rejected-leaves',
  imports: [CommonModule],
  templateUrl: './rejected-leaves.component.html',
  styleUrl: './rejected-leaves.component.css'
})
export class RejectedLeavesComponent implements OnInit {
  
  employees: any[] = [];  // Store API data here

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchLeaveData();
  }

  fetchLeaveData() {
    this.http.get<any[]>('http://localhost:8080/leaves/admin/request').subscribe(
      (data) => {
        this.employees = data;
        console.log(this.employees); // Debugging: Check if data is received
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }
}
