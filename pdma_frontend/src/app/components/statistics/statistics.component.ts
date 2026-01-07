import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {
  stats: any = {};

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadStatistics();
  }

  loadStatistics() {
    this.apiService.getStatistics().subscribe(
      data => this.stats = data,
      error => console.error('Error fetching statistics', error)
    );
  }
}