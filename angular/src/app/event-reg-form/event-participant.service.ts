import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";


@Injectable({
  providedIn: "root",
})

export class EventParticipantService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  postParticipants(fullname: string, agegroup: number, position: string, hasplayed: boolean, userId: number | null, eventId: number | null): Observable<any> {
    const data = {fullname, agegroup, position, hasplayed, userId, eventId};
    return this.http.post(`${this.apiUrl}/participants`, data);

  }
}
