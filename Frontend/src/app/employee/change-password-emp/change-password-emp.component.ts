import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password-emp',
  imports: [FormsModule],
  templateUrl: './change-password-emp.component.html',
  styleUrl: './change-password-emp.component.css'
})
export class ChangePasswordEmpComponent {
   currentPassword: string = '';
    newPassword: string = '';
    confirmPassword: string = '';
    apiUrl: string = 'http://localhost:8080/change-password';
  
    constructor(private http: HttpClient) {}
  
    changePassword() {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        alert('User not logged in');
        return;
      }
  
      if (this.newPassword !== this.confirmPassword) {
        alert('New passwords do not match');
        return;
      }
  
      const requestBody = {
        userId: userId,
        oldPassword: this.currentPassword,
        newPassword: this.newPassword
      };
  
      this.http.post(this.apiUrl, requestBody).subscribe(
        response => {
          alert('Password changed successfully');
        },
        error => {
          alert('Error changing password');
        }
      );
    }
  }
  

