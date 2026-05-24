import { Component } from '@angular/core';
import { SubscriberComponent } from '../subscriber/subscriber.component';
import { BlogPostComponent } from '../blog-post/blog-post.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SubscriberComponent,BlogPostComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
