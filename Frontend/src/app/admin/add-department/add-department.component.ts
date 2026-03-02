import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-department',
  imports: [CommonModule, FormsModule],
  templateUrl:'./add-department.component.html',
  styleUrl:'./add-department.component.css'
})
export class AddDepartmentComponent {
  // API URLs
  private showApiUrl = 'http://localhost:8080/department/show'; // Show department list
  private addApiUrl = 'http://localhost:8080/department/add'; // Add department
  private removeApiUrl = 'http://localhost:8080/department/delete'; // Remove department

  // List of departments
  departments: any[] = [];

  // New Department Object
  newDepartment = { departmentName: '', departmentId: '', description: '' };
  
  // Index to track the department being edited
  editingIndex: number | null = null;

  constructor(private http: HttpClient) {
    this.loadDepartments();
  }

  // Load departments from API
  loadDepartments() {
    this.http.get<any[]>(this.showApiUrl).subscribe(
      (data) => {
        console.log(data);  // Check the data structure in console
        this.departments = data;
      },
      (error) => {
        console.error('Error loading departments:', error);
      }
    );
    
  }

  // Add or Update Department
  addDepartment() {
    // Send only newDepartment, not the whole departments list
    this.http.post(this.addApiUrl, this.newDepartment).subscribe(
      (response: any) => {
        console.log('Department added successfully:', response);
        this.departments.push(response); // Add new department to the list
        this.resetForm(); // Clear input fields after adding
      },
      (error) => {
        console.error('Error adding department:', error);
      }
    );
  }
  
  deleteDepartment(index: number) {
    const departmentName = this.departments[index].departmentName;
  
    const confirmDelete = confirm(`Are you sure you want to delete the department '${departmentName}'?`);
    if (!confirmDelete) return;
  
    console.log(`Attempting to delete department: ${departmentName}`);
  
    // Convert to JSON body format
    const body = { departmentName: departmentName };
  
    this.http.delete(this.removeApiUrl, {
      headers: { 'Content-Type': 'application/json' }, // Required for JSON data
      body: body, // Pass the department name in the request body
      responseType: 'text'
    }).subscribe(
      (response) => {
        console.log('Department deleted successfully:', response);
        this.departments.splice(index, 1);
        alert(`Department '${departmentName}' deleted successfully.`);
      },
      (error) => {
        console.error('Error deleting department:', error);
        alert(`Error: ${error.message || 'Unknown error'}`);
      }
    );
  }
  
  
  
  editDepartment(index: number) {
    this.editingIndex = index;
    this.newDepartment = { ...this.departments[index] }; // Copy selected department
  }
  

  // Reset the form
  resetForm() {
    this.editingIndex = null;
    this.newDepartment = {  departmentName: '', departmentId: '', description: '' };
  }
}
