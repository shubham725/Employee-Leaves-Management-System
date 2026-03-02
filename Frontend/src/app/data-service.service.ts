import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataServiceService {
  private baseUrl = 'http://localhost:8080/login';

  constructor(private http: HttpClient) {}

  login(role: string, userId: string, password: string): Observable<any> {
    const url = `${this.baseUrl}/${role}?userId=${userId}&password=${password}`;
    return this.http.get(url);
  }

  private applyLeaveApi = 'http://localhost:8080/leaves/leaves/request';
  private leaveTypesApi  = 'http://localhost:8080/leavetypes/show';

  applyLeave(leaveRequest: any): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    // Retrieve employeeId from localStorage if not already provided in the request
    const employeeId = localStorage.getItem('employeeId');
    if (employeeId && !leaveRequest.employee?.employeeId) {
      leaveRequest.employee = { employeeId };  // Set employeeId from localStorage
    }

    // Make the POST request to apply for leave
    return this.http.post<string>(this.applyLeaveApi, leaveRequest, { headers, responseType: 'text' as 'json' });
  }

  // Method to get leave types
  getLeaveTypes(): Observable<any[]> {
    return this.http.get<any[]>(this.leaveTypesApi);
  }
}