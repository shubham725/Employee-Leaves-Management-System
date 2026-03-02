import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { DataServiceService } from '../data-service.service';

@Component({
  selector: 'app-login-emp',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  selectedRole: string = '';  // Role selection (admin/employee)
  password: string = '';      // Password
  userId: string = '';        // User ID
  loading: boolean = false;   // Loading state
  showPassword: boolean = false; // Password visibility toggle

  constructor(private router: Router, private loginService: DataServiceService) {}

  onLogin() {
    if (!this.selectedRole || !this.userId || !this.password) {
      alert('⚠ Please fill in all fields.');
      return;
    }

    if (!['admin', 'employee'].includes(this.selectedRole)) {
      alert('⚠ Invalid role selected!');
      return;
    }

    console.log(`🔄 Attempting login as ${this.selectedRole}...`);
    this.loading = true;

    this.loginService.login(this.selectedRole, this.userId, this.password).subscribe({
      next: (response: any) => {
        console.log('✅ Login Successful:', response);
        this.loading = false;

        if (this.selectedRole === 'admin') {
          response ? this.router.navigate(['./admin', response]) : alert('❌ No admin access!');
        } else if (this.selectedRole === 'employee') {
          localStorage.setItem('employee', JSON.stringify(response));
          this.router.navigate(['./employee']);
        }
      },
      error: (err) => {
        console.error('❌ Login Error:', err);
        alert('Invalid credentials. Try again.');
        this.loading = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
