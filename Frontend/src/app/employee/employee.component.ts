import { Component } from '@angular/core';
import { EmpHeaderComponent } from "./emp-header/emp-header.component";
import { EmpSidemanuComponent } from "./emp-sidemanu/emp-sidemanu.component";

@Component({
  selector: 'app-employee',
  imports: [EmpHeaderComponent, EmpSidemanuComponent],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent {

}
