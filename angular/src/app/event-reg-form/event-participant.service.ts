import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventParticipantService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  postParticipants(
    userEmail: string,
    eventId: number | null,
    fullname: string,
    agegroup: number,
    position: string,
    hasplayed: boolean,
    sports: string,
  ): Observable<any> {
    const data = {
      userEmail,
      eventId,
      fullname,
      agegroup,
      position,
      hasplayed,
      sports
    };
    return this.http.post(`${this.apiUrl}/participants`, data);
  }

  getParticipants(): Observable<any> {
    return this.http.get(`${this.apiUrl}/participants/participant`);
  }
}
