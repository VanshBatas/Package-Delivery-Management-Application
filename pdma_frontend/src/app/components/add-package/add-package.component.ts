import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-add-package',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-package.component.html',
  styleUrls: ['./add-package.component.css']
})
export class AddPackageComponent implements OnInit {
  package = {
    package_title: '',
    package_weight: 0,
    package_destination: '',
    description: '',
    isAllocated: false,
    driver: '' // This will store the selected driver's ID
  };

  drivers: any[] = []; // This will store the list of available drivers

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit() {
    this.loadDrivers();
  }

  loadDrivers() {
    console.log('Fetching drivers...');
    this.apiService.getDrivers().subscribe(
      (data) => {
        console.log('Drivers received:', data);
        this.drivers = data;
      },
      (error) => {
        console.error('Error loading drivers:', error);
      }
    );
  }

  onSubmit() {
    console.log('Submitting package:', this.package);
    this.apiService.addPackage(this.package).subscribe(
      (response) => {
        console.log('Package added successfully:', response);
        this.router.navigate(['/list-packages']);
      },
      (error) => {
        console.error('Error adding package:', error);
        alert('An error occurred while adding the package. Please try again.');
      }
    );
  }
}