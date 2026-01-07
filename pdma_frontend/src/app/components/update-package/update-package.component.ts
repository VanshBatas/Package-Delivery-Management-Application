import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-update-package',
  templateUrl: './update-package.component.html',
  styleUrls: ['./update-package.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class UpdatePackageComponent implements OnInit {
  package: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Package ID:', id);
    if (id) {
      this.apiService.getPackageById(id).subscribe(
        (data) => {
          console.log('Fetched package data:', data);
          this.package = data;
        },
        (error) => {
          console.error('Error fetching package:', error);
        }
      );
    }
  }

  onSubmit() {
    console.log('Submitting updated package:', this.package);
    this.apiService.updatePackage(this.package).subscribe(
      (response) => {
        console.log('Package updated successfully:', response);
        this.router.navigate(['/list-packages']);
      },
      (error) => {
        console.error('Error updating package:', error);
      }
    );
  }
}