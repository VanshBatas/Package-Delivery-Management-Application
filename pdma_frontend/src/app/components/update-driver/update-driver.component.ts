import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-update-driver',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-driver.component.html',
  styleUrls: ['./update-driver.component.css']
})
export class UpdateDriverComponent implements OnInit {
  driver: any = {};
  driverId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.driverId = this.route.snapshot.paramMap.get('id') || '';
    if (this.driverId) {
      this.apiService.getDriverById(this.driverId).subscribe(
        data => this.driver = data,
        error => console.error('Error fetching driver', error)
      );
    }
  }

  onSubmit() {
    console.log('Attempting to update driver:', this.driver);
    this.apiService.updateDriver(this.driver).subscribe(
      (response) => {
        console.log('Update response:', response);
        this.router.navigate(['/list-drivers']);
      },
      error => {
        console.error('Error updating driver:', error);
        alert('Failed to update driver. Please try again.');
      }
    );
  }
}