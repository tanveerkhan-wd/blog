import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthService } from '../auth/auth.service';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { SettingComponent } from './setting/setting.component';

const routes: Routes = [
  {
    path:'',
    component:DashboardLayoutComponent,
    canActivate: [AuthService],
    children:[
      {
        path:'dashboard',
        component:DashboardComponent
      },
      {
        path:'settings',
        component:SettingComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BackendRoutingModule { }
