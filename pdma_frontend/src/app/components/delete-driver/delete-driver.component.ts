import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-delete-driver',
  standalone: true,
  templateUrl: './delete-driver.component.html',
  styleUrls: ['./delete-driver.component.css']
})
export class DeleteDriverComponent implements OnInit {
  driverId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.driverId = this.route.snapshot.paramMap.get('id') || '';
  }

  confirmDelete() {
    this.apiService.deleteDriver(this.driverId).subscribe(
      () => {
        console.log('Driver deleted successfully');
        this.router.navigate(['/list-drivers']);
      },
      error => {
        console.error('Error deleting driver', error);
        this.router.navigate(['/invalid-data']);
      }
    );
  }

  cancel() {
    this.router.navigate(['/list-drivers']);
  }
}