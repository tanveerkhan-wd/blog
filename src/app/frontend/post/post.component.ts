import { Component } from '@angular/core';
import { BlogPostComponent } from '../blog-post/blog-post.component';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [BlogPostComponent],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})
export class PostComponent {

}
