import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-add-driver',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-driver.component.html',
  styleUrls: ['./add-driver.component.css']
})
export class AddDriverComponent {
  driver = {
    driver_name: '',
    driver_department: '',
    driver_license: '',
    driver_isActive: false
  };

  constructor(private apiService: ApiService, private router: Router) {}

  onSubmit() {
    this.apiService.addDriver(this.driver).subscribe(
      (response: any) => {
        console.log('Driver added successfully', response);
        this.router.navigate(['/list-drivers']);
      },
      (error: any) => {
        console.error('Error adding driver', error);
        alert('Error adding driver: ' + error.message);
      }
    );
  }
}