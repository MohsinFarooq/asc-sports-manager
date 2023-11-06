import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class StudentuserService {

  private apiUrl = environment.backendUrl

  constructor(private http: HttpClient) {}
  getEvents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/event`);
  }
  getuser(): Observable<any> {
    const userEmail = localStorage.getItem('userEmail');

    return this.http.get(`${this.apiUrl}/student/${userEmail}`);
  }
  postUser(email: string, address: string, mobile: string): Observable<any> {
    const data = { email, address, mobile };
    return this.http.post(`${this.apiUrl}/student`, data);
  }

}
