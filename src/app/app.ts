import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesListComponent } from './series/components/series-list/series-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SeriesListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
