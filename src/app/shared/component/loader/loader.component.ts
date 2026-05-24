import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {

  loading: boolean = false;

  constructor(private loaderService: LoaderService) {}

  ngOnInit(): void{
    this.loaderService.isLoading.subscribe((load:boolean) => {
      this.loading = load;
    });
  }
}
