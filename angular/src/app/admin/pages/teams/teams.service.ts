import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TeamsService {
    constructor(private http: HttpClient) {}
    baseUrl = environment.backendUrl;
    getTeams(): Observable<any> {
        return this.http.get(`${this.baseUrl}/submit-participant/teams`);
      }
    deleteTeams(fullname:string): Observable<any> {
        const url = `${this.baseUrl}/submit-participant/delete/${fullname}`;
        return this.http.delete(url);
      }
}