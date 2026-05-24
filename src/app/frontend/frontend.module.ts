import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrontendRoutingModule } from './frontend-routing.module';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { SubscriberComponent } from './subscriber/subscriber.component';
import { HomeComponent } from './home/home.component';
import { LayoutComponent } from './layout/layout.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FrontendRoutingModule,
    FooterComponent,
    HeaderComponent,
    BlogPostComponent,
    SubscriberComponent,
    HomeComponent,
    LayoutComponent
  ],
  exports: [
    FooterComponent,
    HeaderComponent,
    BlogPostComponent,
    SubscriberComponent,
    HomeComponent,
    LayoutComponent
  ]
})
export class FrontendModule { }
