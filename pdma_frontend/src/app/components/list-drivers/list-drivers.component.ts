import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-list-drivers',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-drivers.component.html',
  styleUrls: ['./list-drivers.component.css']
})
export class ListDriversComponent implements OnInit {
  drivers: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadDrivers();
  }

  loadDrivers() {
    this.apiService.getDrivers().subscribe(
      (data: any[]) => this.drivers = data,
      error => console.error('Error fetching drivers', error)
    );
  }

  deleteDriver(id: string) {
    if (confirm('Are you sure you want to delete this driver?')) {
      console.log('Attempting to delete driver with ID:', id);
      this.apiService.deleteDriver(id).subscribe(
        (response) => {
          console.log('Delete response:', response);
          this.loadDrivers(); // Reload the list after deletion
        },
        (error) => {
          console.error('Error deleting driver:', error);
          if (error.status === 404) {
            alert('Driver not found. It may have been already deleted.');
          } else {
            alert('Failed to delete driver. Please try again.');
          }
          this.loadDrivers(); // Reload the list to ensure it's up to date
        }
      );
    }
  }
}