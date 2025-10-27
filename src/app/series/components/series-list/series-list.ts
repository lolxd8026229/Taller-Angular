import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf, DecimalPipe } from '@angular/common';
import { Serie } from '../../../serie.model';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-list',
  standalone: true,
  templateUrl: './series-list.html',
  styleUrls: ['./series-list.css'],
  imports: [CommonModule, NgFor, NgIf, DecimalPipe]

})

export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  avgSeasons = 0;

  hovered: Serie | null = null;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data: Serie[]) => {
      this.series = data;
      const total = this.series.reduce((acc, s) => acc + s.seasons, 0);
      this.avgSeasons = this.series.length ? total / this.series.length : 0;
    });
  }

  show(series: Serie)  { this.hovered = series; }
  hide()               { this.hovered = null;   }
}
