import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { Component } from '@angular/core';
import { AdminComponent } from './admin/admin.component';
import { EmployeeComponent } from './employee/employee.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AddDepartmentComponent } from './admin/add-department/add-department.component';
import { AdmLeavesComponent } from './admin/adm-leaves/adm-leaves.component';
import { AdminProfileComponent } from './admin/admin-profile/admin-profile.component';
import { AddEmployeeComponent } from './admin/add-employee/add-employee.component';
import { ManageEmployeeComponent } from './admin/manage-employee/manage-employee.component';
import { LeavesManageComponent } from './admin/leaves-manage/leaves-manage.component';
import { AddLeavesComponent } from './employee/add-leaves/add-leaves.component';
import { EmpDashboardComponent } from './employee/emp-dashboard/emp-dashboard.component';
import { LeavesDetailsComponent } from './admin/leaves-details/leaves-details.component';
import { ChangePassComponent } from './admin/change-pass/change-pass.component';
import { LeavesStatusComponent } from './employee/leaves-status/leaves-status.component';
import { ChangePasswordEmpComponent } from './employee/change-password-emp/change-password-emp.component';
import { AdmLogoutComponent } from './admin/adm-logout/adm-logout.component';
import { EmpProfileComponent } from './employee/emp-profile/emp-profile.component';
import { EmpLogoutComponent } from './employee/emp-logout/emp-logout.component';
import { PendingLeavesComponent } from './admin/pending-leaves/pending-leaves.component';
import { AprovedLeavesComponent } from './admin/aproved-leaves/aproved-leaves.component';
import { RejectedLeavesComponent } from './admin/rejected-leaves/rejected-leaves.component';
import { EmployeeDetailsComponent } from './admin/employee-details/employee-details.component';
import { EmpDetailsComponent } from './employee/emp-details/emp-details.component';
import { EmpPendingLeavesComponent } from './employee/emp-pending-leaves/emp-pending-leaves.component';
import { EmpAprovedLeavesComponent } from './employee/emp-aproved-leaves/emp-aproved-leaves.component';
import { EmpRejectedLeavesComponent } from './employee/emp-rejected-leaves/emp-rejected-leaves.component';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'app-login',
        pathMatch: 'full',
    },
    {
        path: 'app-login',
        component: LoginComponent,
    },
        {
            path: "admin",
            component: AdminComponent,
            children: [
                { path: '', redirectTo: 'admin-dashboard', pathMatch: 'full' },
                { path:'admin-dashboard', component:DashboardComponent},
                { path:'add-department', component:AddDepartmentComponent},
                { path:'adm-leaves', component:AdmLeavesComponent},
                { path :'admin-profile', component:AdminProfileComponent },
                { path : 'add-employee' , component:AddEmployeeComponent},
                { path: 'manage-employee', component:ManageEmployeeComponent},
                { path:'leaves-manages', component:LeavesManageComponent},
                { path: 'leavesAllDetails', component: LeavesDetailsComponent },
                { path:'Change-Password', component:ChangePassComponent},
                { path:'adm-profile' , component:AdminProfileComponent},
                { path:'adm-logout', component:AdmLogoutComponent},
                { path:'pending-leaves',component:PendingLeavesComponent},
                { path:'aproved-leaves',component:AprovedLeavesComponent},
                { path:'rejected-leaves',component:RejectedLeavesComponent},
                { path:'employee-details/:id', component:EmployeeDetailsComponent},
                


                
            ]
    },
    {
        path: "employee",
    component: EmployeeComponent,
    children: [
      { path: '', redirectTo: 'emp-dashboard', pathMatch: 'full' },
      { path: 'emp-dashboard', component: EmpDashboardComponent },
      { path: 'add-leaves', component: AddLeavesComponent },
      { path: 'leaves-status', component: LeavesStatusComponent },
      { path: 'change-password-emp', component:ChangePasswordEmpComponent},
      { path:'emp-profile', component:EmpProfileComponent},
      { path:'emp-logout', component:EmpLogoutComponent},
      { path:'empll-details', component:EmpDetailsComponent},
      { path:'emp-pendingleaves',component:EmpPendingLeavesComponent},
      { path:'emp-aprved-leaves',component:EmpAprovedLeavesComponent},
      { path:'emp-rejected-leaves',component:EmpRejectedLeavesComponent},
    ]
    }

]
