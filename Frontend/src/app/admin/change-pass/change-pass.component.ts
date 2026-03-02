import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-pass',
  imports: [FormsModule],
  templateUrl: './change-pass.component.html',
  styleUrl: './change-pass.component.css'
})
export class ChangePassComponent {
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
