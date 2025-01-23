import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../services/loader.service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent {
  loading = false;

  constructor(private loaderService: LoaderService) {
    this.loaderService.isLoading.subscribe((loading) => {
      setTimeout(() => {
        this.loading = loading;
      });
    });
  }
}
