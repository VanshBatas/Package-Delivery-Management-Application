import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080/32196741/vansh/api/v1';

  constructor(private http: HttpClient) { }

  // Existing methods
  getDrivers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/drivers`);
  }

  addDriver(driver: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/drivers/add`, driver);
  }

  deleteDriver(id: string): Observable<any> {
    console.log('ApiService: Deleting driver with ID:', id);
    return this.http.delete(`${this.apiUrl}/drivers?id=${id}`);
  }

  updateDriver(driver: any): Observable<any> {
    console.log('ApiService: Updating driver:', driver);
    return this.http.put(`${this.apiUrl}/drivers`, driver);
  }

  getPackages(): Observable<any> {
    return this.http.get(`${this.apiUrl}/packages`);
  }

  addPackage(pkg: any): Observable<any> {
    console.log('ApiService: Adding package:', pkg);
    return this.http.post(`${this.apiUrl}/packages/add`, pkg);
  }

  deletePackage(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/packages/${id}`);
  }

  updatePackage(pkg: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/packages`, pkg);
  }

  // New methods

  getDriverById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/drivers/${id}`);
  }

  getPackageById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/packages/${id}`);
  }

  getStatistics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/statistics`);
  }
}