import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../series.service';
import { Serie } from '../Serie';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.component.html'
})
export class SeriesListComponent implements OnInit {
  public series: Serie[] = [];
  public selectedSerie: Serie | null = null;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getAll().subscribe(data => {
      this.series = data || [];
    });
  }

  showDetails(serie: Serie): void {
    this.selectedSerie = serie;
  }

  get averageSeasons(): string {
    if (!this.series || this.series.length === 0) return '0.00';
    const avg = this.series.reduce((sum, s) => sum + (s.seasons || 0), 0) / this.series.length;
    return avg.toFixed(2);
  }
}
