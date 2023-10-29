import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  baseUrl = environment.backendUrl;

  constructor(private http: HttpClient) {}

  createEvent(event: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/event`, event);
  }

  getEvents(): Observable<any> {
    return this.http.get(`${this.baseUrl}/event`);
  }

  updateEvent(event: any): Observable<any> {
    return this.http.patch(`${this.baseUrl}/event`, event);
  }

  deleteEvent(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/event`, { body: { id } });
  }
}
