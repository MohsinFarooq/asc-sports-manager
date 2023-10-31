import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Component, OnInit } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentuserService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}
  getEvents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/event`);
  }
}
