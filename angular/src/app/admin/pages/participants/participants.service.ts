import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ParticipantsService {
  constructor(private http: HttpClient) {}
  baseUrl = environment.backendUrl;

  submitParticipants(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/submit-participant`, data);
  }
  deleteParticipant(userEmail: string): Observable<any> {
    const url = `${this.baseUrl}/participants/${userEmail}`;
    return this.http.delete(url);
  }
  deleteAllParticipant(sports: string): Observable<any> {
    const url = `${this.baseUrl}/participants/delete/${sports}`;
    return this.http.delete(url);
  }
}
