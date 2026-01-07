import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-delete-package',
  standalone: true,
  templateUrl: './delete-package.component.html',
  styleUrls: ['./delete-package.component.css']
})
export class DeletePackageComponent implements OnInit {
  packageId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.packageId = this.route.snapshot.paramMap.get('id') || '';
  }

  confirmDelete() {
    this.apiService.deletePackage(this.packageId).subscribe(
      () => {
        console.log('Package deleted successfully');
        this.router.navigate(['/list-packages']);
      },
      error => {
        console.error('Error deleting package', error);
        this.router.navigate(['/invalid-data']);
      }
    );
  }

  cancel() {
    this.router.navigate(['/list-packages']);
  }
}