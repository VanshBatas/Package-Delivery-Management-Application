import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { SocketService } from '../../services/socket.service';
import { WeightInGramsPipe } from '../../pipes/weight-in-grams.pipe';


@Component({
  selector: 'app-list-packages',
  templateUrl: './list-packages.component.html',
  styleUrls: ['./list-packages.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, WeightInGramsPipe]
})
export class ListPackagesComponent implements OnInit {
  packages: any[] = [];
  selectedLanguage: string = 'es'; // Default to Spanish
  languages = [
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' }
  ];

  constructor(private apiService: ApiService, private socketService: SocketService, private router: Router) {}

  ngOnInit() {
    this.loadPackages();
    this.listenForTranslations();
  }

  loadPackages() {
    this.apiService.getPackages().subscribe(
      (data) => {
        this.packages = data;
        console.log('Packages loaded:', this.packages);
      },
      (error) => {
        console.error('Error loading packages:', error);
      }
    );
  }

  deletePackage(id: string) {
    if (confirm('Are you sure you want to delete this package?')) {
      this.apiService.deletePackage(id).subscribe(
        () => {
          console.log('Package deleted successfully');
          this.loadPackages(); // Reload the list after deletion
        },
        (error) => {
          console.error('Error deleting package:', error);
        }
      );
    }
  }

  updatePackage(id: string) {
    this.router.navigate(['/update-package', id]);
  }

  translateDescription(packageId: string, description: string) {
    this.socketService.emit('translate', {
      packageId,
      description,
      targetLanguage: this.selectedLanguage
    });
  }

  listenForTranslations() {
    this.socketService.listen('translationComplete').subscribe((data: any) => {
      const index = this.packages.findIndex(p => p._id === data.packageId);
      if (index !== -1) {
        this.packages[index].translatedDescription = data.translatedText;
      }
    });
  }
}