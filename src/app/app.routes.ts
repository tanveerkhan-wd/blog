import { Routes } from '@angular/router';
import { BlogDetailComponent } from './frontend/blog-detail/blog-detail.component';
import { HomeComponent } from './frontend/home/home.component';
import { AboutComponent } from './frontend/about/about.component';
import { BlogPostComponent } from './frontend/blog-post/blog-post.component';
import { LayoutComponent } from './frontend/layout/layout.component';
import { AccessLoginGuard } from './guard/access-login.guard';
import { AccessDeniedComponent } from './shared/component/access-denied/access-denied.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
        pathMatch: 'full'
      },
      {
        path: 'post/:id',
        component: BlogDetailComponent
      },
      {
        path: 'about',
        component: AboutComponent
      },
      {
        path: 'blogs',
        component: BlogPostComponent
      }
    ]
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m=>m.AuthModule),
    canActivate: [AccessLoginGuard]
  },
  {
      path:'admin',
      loadChildren: () => import('./backend/backend.module').then(m=>m.BackendModule)
  },
  { path: 'access-denied', component: AccessDeniedComponent },
  { path: '**', redirectTo: '/access-denied', pathMatch: 'full' }

];
